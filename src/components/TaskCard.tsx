import React, { useState } from "react";
import axios from "axios";
import { useAccount } from "wagmi";
import { enqueueSnackbar } from "notistack";
import { Edit2, Info } from "react-feather";
import ToggleSwitch from "./ToggleSwitch";
import { isValidURL, log } from "../utils/helper";
import { TaskCardProps, TaskType } from "../utils/types";

const TaskCard: React.FC<TaskCardProps> = ({ task, refreshTasks }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState(task);
  const [linkErrors, setLinkErrors] = useState<boolean[]>(
    task.links.map(() => false),
  );
  const [expiryError, setExpiryError] = useState<string | null>(null);
  const apiUrl = import.meta.env.VITE_API_URL;
  const { address } = useAccount();

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const toggleTaskActive = () => {
    setEditedTask({ ...editedTask, isActive: !editedTask.isActive });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === "identifier") {
      const newValue = value.replace(/\s/g, "");

      setEditedTask((prevData) => ({
        ...prevData,
        [name]: newValue,
      }));
    } else {
      setEditedTask((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  const handleLinkChange = (index: number, value: string) => {
    setEditedTask((prevData) => {
      const newLinks = [...prevData.links];

      if (value.trim() === "") {
        newLinks.splice(index, 1);
      } else {
        newLinks[index] = value;
      }

      return { ...prevData, links: newLinks };
    });

    setLinkErrors((prevErrors) => {
      const newErrors = [...prevErrors];

      if (value.trim() === "") {
        newErrors.splice(index, 1);
      } else {
        newErrors[index] = !isValidURL(value);
      }

      return newErrors;
    });
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;

    setEditedTask((prevData) => {
      const newData = { ...prevData };

      if (value) {
        const [year, month, day] = value.split("-").map(Number);
        const dateTime = new Date(Date.UTC(year, month - 1, day, 0, 0, 0));
        const currentTime = Date.now();

        if (dateTime.getTime() < currentTime) {
          setExpiryError("Expiry date cannot be in the past.");
          newData.expiry = 0;
        } else {
          setExpiryError(null);
          newData.expiry = dateTime.getTime();
        }
      } else {
        newData.expiry = 0;
      }

      return newData;
    });
  };

  const addLink = () => {
    setEditedTask((prevData) => ({
      ...prevData,
      links: [...prevData.links, ""],
    }));
    setLinkErrors((prevErrors) => [...prevErrors, false]);
  };

  const removeLink = (index: number) => {
    setEditedTask((prevData) => {
      const newLinks = [...prevData.links];

      newLinks.splice(index, 1);
      return { ...prevData, links: newLinks };
    });
    setLinkErrors((prevErrors) => {
      const newErrors = [...prevErrors];

      newErrors.splice(index, 1);
      return newErrors;
    });
  };

  const updateTask = async (cleanedFormData: TaskType) => {
    try {
      const response = await axios.patch(
        `${apiUrl}/admin/task/${task._id}`,
        cleanedFormData,
        {
          headers: {
            address,
            "Content-Type": "application/json",
          },
        },
      );

      refreshTasks();
      if (response.status === 200 || response.status === 201) {
        enqueueSnackbar("Task updated successfully!", {
          autoHideDuration: 3000,
          variant: "success",
        });
      } else {
        enqueueSnackbar("Error updating task", {
          autoHideDuration: 3000,
          variant: "error",
        });
      }
    } catch (error) {
      log("There was an error updating the task:", error);
    }
  };

  const handleSaveClick = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedFormData: Partial<TaskType> = { ...editedTask };

    if (cleanedFormData._id) delete cleanedFormData._id;

    if (cleanedFormData.createdAt) delete cleanedFormData.createdAt;

    if (cleanedFormData.updatedAt) delete cleanedFormData.updatedAt;

    if (cleanedFormData.__v) delete cleanedFormData.__v;

    cleanedFormData.links = cleanedFormData?.links?.filter(
      (link: string) => link.trim() !== "",
    );
    updateTask(cleanedFormData as TaskType);
    setIsEditing(false);
  };

  const handleCancelClick = () => {
    setIsEditing(false);
    setEditedTask(task);
  };

  return (
    <form
      onSubmit={handleSaveClick}
      className="border border-gray-200 p-6 rounded-lg shadow-lg bg-white relative group"
    >
      {!isEditing && (
        <Edit2
          className="w-6 h-6 absolute top-1 right-1 cursor-pointer z-10 opacity-0 group-hover:opacity-100 duration-300 text-black"
          onClick={handleEditClick}
        />
      )}

      <h2 className="text-2xl font-bold mb-3 text-gray-900 ">
        {isEditing ? (
          <input
            type="text"
            name="name"
            value={editedTask.name}
            onChange={handleInputChange}
            className="border border-gray-300 rounded p-2 w-full"
            required
          />
        ) : (
          editedTask.name
        )}
      </h2>

      <p className="mb-4 text-gray-700">
        {isEditing ? (
          <input
            type="text"
            name="description"
            value={editedTask.description}
            onChange={handleInputChange}
            className="border border-gray-300 rounded p-2 w-full"
            required
          />
        ) : (
          editedTask.description
        )}
      </p>

      <div className="mb-2 text-gray-700 flex flex-col gap-2">
        <p>
          <span className="font-bold">EXP:</span>{" "}
          {isEditing ? (
            <input
              type="number"
              name="EXP"
              value={editedTask.EXP}
              onChange={handleInputChange}
              className="border border-gray-300 rounded p-2"
              required
            />
          ) : (
            editedTask.EXP
          )}
        </p>
        <p>
          <span className="font-bold">Expiry Date:</span>{" "}
          {isEditing ? (
            <div className="w-full">
              <input
                type="date"
                name="expiry"
                value={
                  editedTask.expiry
                    ? new Date(editedTask.expiry).toISOString().split("T")[0]
                    : ""
                }
                onChange={handleExpiryChange}
                className="border border-gray-300 rounded p-2 w-full"
                required
              />
              {expiryError && (
                <p className="text-red-500 text-sm mt-1">{expiryError}</p>
              )}
            </div>
          ) : (
            new Date(editedTask.expiry).toLocaleDateString()
          )}
        </p>
        <p>
          <span className="font-bold">Identifier:</span>{" "}
          {isEditing ? (
            <div className="w-full">
              <input
                type="text"
                name="identifier"
                value={editedTask.identifier}
                onChange={handleInputChange}
                className="border border-gray-300 rounded p-2 w-full"
                required
              />
              <div className="text-black text-sm mt-1 flex items-center">
                <Info className="inline-block mr-1 h-4 w-4" />
                Identifier needs to be unique and cannot contain spaces.
              </div>
            </div>
          ) : (
            editedTask.identifier
          )}
        </p>

        <div className="flex gap-2">
          <span className="font-bold">Active:</span>{" "}
          {isEditing ? (
            <ToggleSwitch
              width={46}
              value={editedTask.isActive}
              onChange={toggleTaskActive}
            />
          ) : (
            <ToggleSwitch
              width={46}
              value={task.isActive}
              onChange={() => {}}
            />
          )}
        </div>
      </div>

      {(isEditing || (task.links && task.links.length > 0)) && (
        <div className="text-blue-500 ">
          <span className="font-bold text-gray-700">Links:</span>
          {editedTask.links.map((link, index) => (
            <div className="w-full mb-2 flex gap-2 items-center " key={index}>
              <label className="block">{index + 1}:</label>
              <div className="flex items-center gap-2 w-full">
                <input
                  type="text"
                  value={link}
                  onChange={(e) => handleLinkChange(index, e.target.value)}
                  disabled={!isEditing}
                  className={`w-full p-2 border rounded focus:outline-none ${
                    linkErrors[index] ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {isEditing && (
                  <button
                    onClick={() => removeLink(index)}
                    className="bg-red-500 text-white p-2 rounded"
                  >
                    Remove
                  </button>
                )}
              </div>
              {linkErrors[index] && (
                <p className="text-red-500 text-sm mt-1">Invalid URL</p>
              )}
            </div>
          ))}
          {isEditing && (
            <button
              onClick={addLink}
              className="bg-blue-500 text-white p-2 rounded mt-2"
            >
              Add Link
            </button>
          )}
        </div>
      )}

      {isEditing && (
        <div className="flex flex-col w-full gap-2 mt-4">
          <button
            // onClick={handleSaveClick}
            type="submit"
            className="bg-blue-500 text-white p-2 rounded"
          >
            Save
          </button>
          <button
            onClick={handleCancelClick}
            className="bg-gray-300 text-gray-700 p-2 rounded"
          >
            Cancel
          </button>
        </div>
      )}
    </form>
  );
};

export default TaskCard;
