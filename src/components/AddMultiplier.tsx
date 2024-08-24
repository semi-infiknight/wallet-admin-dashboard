import React, { useState } from "react";

const AddMultiplier = ({ saveReward }: any) => {
  const [multiplierName, setMultiplierName] = useState("");
  const [multiplierValue, setMultiplierValue] = useState("");
  const [multiplierDescription, setMultiplierDescription] = useState("");
  const [multiplierImage, setMultiplierImage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const multiplierData = {
      rewardType: "MULTIPLIEREWARD",
      multiplierDetails: {
        multiplier: multiplierName,
        amount: multiplierValue,
        multiplierDescription,
        multiplierImageUrl: multiplierImage,
      },
    };

    saveReward(multiplierData, "MULTIPLIEREWARD");
  };

  return (
    <div onSubmit={handleSubmit} className="space-y-4 p-4">
      <div className="flex items-center">
        <label className="block text-sm font-medium text-gray-700">
          Multiplier Name:{" "}
        </label>
        <input
          type="text"
          value={multiplierName}
          onChange={(e) => setMultiplierName(e.target.value)}
          className="p-2 w-full rounded-md border shadow-sm"
          required
        />
      </div>

      <div className="flex items-center">
        <label className="block text-sm font-medium text-gray-700">
          Multiplier Value
        </label>
        <input
          type="number"
          value={multiplierValue}
          onChange={(e) => setMultiplierValue(e.target.value)}
          className="p-2 w-full rounded-md border shadow-sm"
          required
        />
      </div>

      <div className="flex items-center">
        <label className="block text-sm font-medium text-gray-700">
          Multiplier Description
        </label>
        <textarea
          value={multiplierDescription}
          onChange={(e) => setMultiplierDescription(e.target.value)}
          className=" w-full rounded-md border shadow-sm"
          required
        />
      </div>

      <div className="flex items-center">
        <label className="p-1 block text-sm font-medium text-gray-700">
          Multiplier Image URL
        </label>
        <input
          type="url"
          value={multiplierImage}
          onChange={(e) => setMultiplierImage(e.target.value)}
          className="p-2 w-full rounded-md border shadow-sm"
          required
        />
      </div>

      <div>
        <button
          onClick={handleSubmit}
          className="block rounded-md  py-2 px-4 text-sm font-medium text-white bg-green-500 mx-auto shadow-sm"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default AddMultiplier;
