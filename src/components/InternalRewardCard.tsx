import React, { useState } from "react";
import axios from "axios";
import { useAccount } from "wagmi";
import { enqueueSnackbar } from "notistack";
import { Edit2, Info } from "react-feather";
import { isValidURL, isValidTokenAddress, log } from "../utils/helper";
import ToggleSwitch from "./ToggleSwitch";
import TokenReward from "./TokenReward";
import MultiplierReward from "./MultiplierReward";
import {
  InternalRewardCardProps,
  RewardType,
  UserRewardType,
} from "../utils/types";

const InternalRewardCard = ({
  reward,
  refreshRewards,
}: InternalRewardCardProps) => {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editedReward, setEditedReward] = useState<RewardType>(reward);
  const [expiryError, setExpiryError] = useState<string | null>(null);
  const [linkErrors, setLinkErrors] = useState<boolean[]>(
    reward.links.map(() => false),
  );
  const [tokenAddressError, setTokenAddressError] = useState<string | null>(
    null,
  );
  const apiUrl = import.meta.env.VITE_API_URL;
  const { address } = useAccount();

  log("remove this", tokenAddressError);

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const toggleRewardActive = () => {
    setEditedReward({ ...editedReward, isActive: !editedReward.isActive });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setEditedReward((prevData: RewardType) => ({
      ...prevData,
      [name]: value,
    }));
    if (name === "tokenAddress") {
      if (!isValidTokenAddress(value)) {
        setTokenAddressError("Invalid token address.");
        return;
      }

      setTokenAddressError(null);
    }
  };

  const handleLinkChange = (index: number, value: string) => {
    setEditedReward((prevData: RewardType) => {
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

    setEditedReward((prevData: RewardType) => {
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
    setEditedReward((prevData: RewardType) => ({
      ...prevData,
      links: [...prevData.links, ""],
    }));
    setLinkErrors((prevErrors) => [...prevErrors, false]);
  };

  const removeLink = (index: number) => {
    setEditedReward((prevData: RewardType) => {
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

  const updateReward = async (cleanedFormData: RewardType) => {
    try {
      const response = await axios.patch(
        `${apiUrl}/admin/reward/${reward._id}`,
        cleanedFormData,
        {
          headers: {
            address,
            "Content-Type": "application/json",
          },
        },
      );

      refreshRewards();
      if (response.status === 200 || response.status === 201) {
        enqueueSnackbar("Reward updated successfully!", {
          autoHideDuration: 3000,
          variant: "success",
        });
      } else {
        enqueueSnackbar("Error updating reward", {
          autoHideDuration: 3000,
          variant: "error",
        });
      }
    } catch (error) {
      log("There was an error updating the reward:", error);
    }
  };

  const handleSaveClick = (e: React.FormEvent) => {
    e.preventDefault();

    const cleanedFormData: Partial<RewardType> = { ...editedReward };

    if (cleanedFormData._id) delete cleanedFormData._id;

    if (cleanedFormData.createdAt) delete cleanedFormData.createdAt;

    if (cleanedFormData.updatedAt) delete cleanedFormData.updatedAt;

    if (cleanedFormData.__v) delete cleanedFormData.__v;

    cleanedFormData.links = cleanedFormData?.links?.filter(
      (link: string) => link.trim() !== "",
    );

    updateReward(cleanedFormData as RewardType);
    setIsEditing(false);
  };

  const handleCancelClick = () => {
    setIsEditing(false);
    setEditedReward(reward);
  };

  return (
    <form
      className="border border-gray-200 p-4 rounded-lg shadow-lg bg-white relative group text-black"
      onSubmit={handleSaveClick}
    >
      {!isEditing && (
        <Edit2
          className="w-6 h-6 absolute top-1 right-1 cursor-pointer z-10 opacity-0 group-hover:opacity-100 duration-300"
          onClick={handleEditClick}
        />
      )}

      <div className="text-2xl font-bold mb-2">
        {isEditing ? (
          <input
            type="text"
            name="name"
            value={editedReward.name}
            onChange={handleInputChange}
            className="border border-gray-300 rounded p-2 w-full"
            required
          />
        ) : (
          editedReward.name
        )}
      </div>

      <div className="flex flex-col gap-2">
        <div>
          <strong>Description: </strong>
          {isEditing ? (
            <input
              type="text"
              name="description"
              value={editedReward.description}
              onChange={handleInputChange}
              className="border border-gray-300 rounded p-2 w-full"
              required
            />
          ) : (
            editedReward.description
          )}
        </div>

        <div>
          <strong>Burn EXP: </strong>
          {isEditing ? (
            <input
              type="number"
              name="burnEXP"
              value={editedReward.burnEXP}
              onChange={handleInputChange}
              className="border border-gray-300 rounded p-2 w-full"
              required
            />
          ) : (
            editedReward.burnEXP
          )}
        </div>

        <div>
          <strong>Expiry Date: </strong>
          {isEditing ? (
            <div className="w-full">
              <input
                type="date"
                name="expiry"
                value={
                  editedReward.expiry
                    ? new Date(editedReward.expiry).toISOString().split("T")[0]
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
            new Date(editedReward.expiry).toLocaleString()
          )}
        </div>

        <div>
          <strong>Identifier: </strong>
          {isEditing ? (
            <div className="w-full">
              <input
                type="text"
                name="identifier"
                value={editedReward.identifier}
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
            editedReward.identifier
          )}
        </div>

        <div className="flex gap-2">
          <span className="font-bold">Active:</span>
          {isEditing ? (
            <ToggleSwitch
              width={46}
              value={editedReward.isActive}
              onChange={toggleRewardActive}
            />
          ) : (
            <ToggleSwitch
              width={46}
              value={reward.isActive}
              onChange={() => {}}
            />
          )}
        </div>

        <div className="flex flex-col gap-2">
          {reward.rewards.map((userReward: UserRewardType, index: number) => (
            <div key={index}>
              {userReward.rewardType === "TOKENREWARD" && (
                <TokenReward
                  reward={userReward}
                  isEditing={isEditing}
                  handleInputChange={handleInputChange}
                />
              )}

              {userReward.rewardType === "MULTIPLIEREWARD" && (
                <MultiplierReward
                  multiplierDetails={userReward}
                  isEditing={isEditing}
                  handleInputChange={handleInputChange}
                />
              )}
            </div>
          ))}
        </div>

        {(isEditing || (reward.links && reward.links.length > 0)) && (
          <div className="text-blue-500 ">
            <strong className="text-gray-700">Links:</strong>
            {editedReward.links.map((link: string, index: number) => (
              <div className="w-full mb-2 " key={index}>
                <div className="w-full flex gap-2 items-center">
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
          <div className="w-full flex flex-col gap-2">
            <button
              className="bg-blue-500 text-white p-2 rounded"
              type="submit"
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
      </div>
    </form>
  );
};

export default InternalRewardCard;
