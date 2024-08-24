import React, { useState } from "react";
import axios from "axios";
import { useSnackbar } from "notistack";
import { useAccount } from "wagmi";
import { Info } from "react-feather";
import { log, isValidTokenAddress, isValidURL } from "../utils/helper";
import ToggleSwitch from "../components/ToggleSwitch";
import AddToken from "../components/AddToken";
import AddMultiplier from "../components/AddMultiplier";
import TokenReward from "../components/TokenReward";
import MultiplierReward from "../components/MultiplierReward";

const CreateReward = () => {
  const initialFormState = {
    name: "",
    description: "",
    isActive: true,
    links: [""],
    expiry: 0,
    burnEXP: "",
    tokenAddress: "",
    tokenAmount: "",
    tokenDecimal: "",
    chain: "",
    identifier: "",
  };

  const { address } = useAccount();
  const [expiryDate, setExpiryDate] = useState("");
  const [linkErrors, setLinkErrors] = useState<boolean[]>([]);
  const [showAddToken, setShowAddToken] = useState(false);
  const [showMultiply, setShowMultiply] = useState(false);
  const [expiryError, setExpiryError] = useState<string | null>(null);
  const [tokenAddressError, setTokenAddressError] = useState<string | null>(
    null,
  );
  // const [tokenDetails, setTokenDetails] = useState<TokenDetails[] | null>(null);
  const [formData, setFormData] = useState(initialFormState);
  const { enqueueSnackbar } = useSnackbar();
  const [createdRewards, setCreatedRewards] = useState<any[]>([]);
  const apiUrl = import.meta.env.VITE_API_URL;

  log("remove this", tokenAddressError);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type } = e.target;

    if (name === "tokenAddress") {
      if (!isValidTokenAddress(value)) {
        setTokenAddressError("Invalid token address.");
        return;
      }

      setTokenAddressError(null);
    }

    if (name === "identifier") {
      const newValue = value.replace(/\s/g, "");

      setFormData((prevData) => ({
        ...prevData,
        [name]: newValue,
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]:
          type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
      }));
    }
  };

  const handleToggleSwitchChange = () => {
    setFormData((prevData) => ({
      ...prevData,
      isActive: !prevData.isActive,
    }));
  };

  const handleLinkChange = (index: number, value: string) => {
    setFormData((prevData) => {
      const newLinks = [...prevData.links];

      newLinks[index] = value;
      return { ...prevData, links: newLinks };
    });

    setLinkErrors((prevErrors) => {
      const newErrors = [...prevErrors];

      if (value.trim() === "") {
        newErrors[index] = false;
      } else {
        newErrors[index] = !isValidURL(value);
      }

      return newErrors;
    });
  };

  const addLinkInput = () => {
    setFormData((prevData) => ({
      ...prevData,
      links: [...prevData.links, ""],
    }));
  };

  const removeLinkInput = (index: number) => {
    setFormData((prevData) => {
      const newLinks = prevData.links.filter((_, i) => i !== index);

      return { ...prevData, links: newLinks };
    });
  };

  const handleExpiryChange = (e: any) => {
    const { value } = e.target;

    setExpiryDate(value);

    setFormData((prevData) => {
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

  const createNewReward = async () => {
    const cleanedFormData = {
      ...formData,
      links: formData.links.filter((link) => link.trim() !== ""),
    };

    try {
      const response = await axios.post(
        `${apiUrl}/admin/reward`,
        cleanedFormData,
        {
          headers: {
            address,
            "Content-Type": "application/json",
          },
        },
      );

      if (response.status === 200 || response.status === 201) {
        enqueueSnackbar("Reward created successfully!", {
          autoHideDuration: 3000,
          variant: "success",
        });
        setFormData(initialFormState);
        setExpiryDate("");
      } else {
        enqueueSnackbar("Error creating reward", {
          autoHideDuration: 3000,
          variant: "error",
        });
      }
    } catch (error) {
      log("Error creating reward", error, "error");
    }
  };

  const handleNewRewards = (reward: any, type: string) => {
    setCreatedRewards((prevRewards) => [...prevRewards, reward]);
    if (type === "MULTIPLIEREWARD") {
      setShowMultiply(false);
    } else if (type === "TOKENREWARD") {
      setShowAddToken(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createNewReward();
  };

  const handleInputChange = () => {
    // const { name, value } = e.target;
    // setFormData((prevData) => ({
    //   ...prevData,
    //   [name]: value,
    // }));
  };

  return (
    <div className="w-full max-h-full flex justify-center overflow-y-scroll">
      <div className="bg-white h-fit w-full border max-w-[500px] rounded-xl my-[4%] p-4">
        <h2 className="text-2xl font-bold mb-4">Create Reward</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-2">Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2">Description:</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label className="flex items-center gap-2">
              Is Active
              <ToggleSwitch
                width={37}
                value={formData.isActive}
                onChange={handleToggleSwitchChange}
              />
            </label>
          </div>
          {formData.links.map((link, index) => (
            <div className="mb-4 flex items-center" key={index}>
              <div className="w-full">
                <label className="block mb-2">Link {index + 1}:</label>
                <input
                  type="text"
                  value={link}
                  onChange={(e) => handleLinkChange(index, e.target.value)}
                  className={`w-full p-2 border rounded focus:outline-none ${
                    linkErrors[index] ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {linkErrors[index] && (
                  <p className="text-red-500 text-sm mt-1">Invalid URL</p>
                )}
              </div>
              {formData.links.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeLinkInput(index)}
                  className="ml-2 p-2 bg-red-500 text-white rounded"
                >
                  -
                </button>
              )}
              {index === formData.links.length - 1 && (
                <button
                  type="button"
                  onClick={addLinkInput}
                  className="ml-2 p-2 bg-blue-500 text-white rounded"
                >
                  +
                </button>
              )}
            </div>
          ))}
          <div className="mb-4">
            <label className="block mb-2">Expiry Date:</label>
            <input
              type="date"
              name="expiryDate"
              value={expiryDate}
              onChange={handleExpiryChange}
              className="w-full p-2 border rounded"
              required
            />
            {expiryError && (
              <p className="text-red-500 text-sm mt-1">{expiryError}</p>
            )}
          </div>
          <div className="mb-4">
            <label className="block mb-2">Burn EXP:</label>
            <input
              type="number"
              name="burnEXP"
              value={formData.burnEXP}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2">Identifier</label>

            <input
              type="text"
              name="identifier"
              value={formData.identifier}
              onChange={handleChange}
              className="w-full p-2 border rounded "
              required
            />
            <div className="text-black text-sm mt-1 flex items-center">
              <Info className="inline-block mr-1 h-4 w-4" />
              Identifier needs to be unique and cannot contain spaces.
            </div>
          </div>

          {createdRewards && createdRewards.length > 0 && (
            <div className="w-full">
              {createdRewards.map((reward: any, index: number) => (
                <div key={index} className="">
                  {reward.rewardType === "TOKENREWARD" && (
                    <TokenReward
                      reward={reward}
                      isEditing={true}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {reward.rewardType === "MULTIPLIEREWARD" && (
                    <MultiplierReward
                      multiplierDetails={reward}
                      isEditing={true}
                      handleInputChange={handleInputChange}
                    />
                  )}
                </div>
              ))}
            </div>
          )}

          <div className={`p-2 border mb-2 ${showAddToken && "bg-blue-200 "}`}>
            <button
              className={` text-white p-2 rounded w-full ${
                showAddToken ? "bg-red-500 " : "bg-blue-500 "
              }`}
              onClick={(e) => {
                e.preventDefault();
                setShowAddToken(!showAddToken);
              }}
            >
              {showAddToken ? "Cancel" : "Add Token"}
            </button>
            {showAddToken && <AddToken saveReward={handleNewRewards} />}
          </div>

          <div className={`p-2 border mb-2 ${showMultiply && "bg-blue-200 "}`}>
            <button
              className={` text-white p-2 rounded w-full ${
                showMultiply ? "bg-red-500 " : "bg-blue-500 "
              }`}
              onClick={() => setShowMultiply(!showMultiply)}
            >
              {showMultiply ? "Cancel" : "Add Multiplier"}
            </button>

            {showMultiply && <AddMultiplier saveReward={handleNewRewards} />}
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600"
          >
            Create Reward
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateReward;
