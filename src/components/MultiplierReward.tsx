import React, { useState } from "react";
import { MultiplierRewardProps } from "../utils/types";

const MultiplierReward = ({
  multiplierDetails,
  isEditing,
  handleInputChange,
}: MultiplierRewardProps) => {
  const [imageError, setImageError] = useState<boolean>(false);

  return (
    <div className=" bg-white shadow-md rounded-lg p-4 mx-4 border">
      <div className="flex items-center mb-4">
        {multiplierDetails.multiplierDetails.multiplierImageUrl &&
        !imageError ? (
          <img
            src={multiplierDetails.multiplierDetails.multiplierImageUrl}
            alt="Multiplier logo"
            className="w-10 h-10 rounded-full mr-4"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-10 h-10 rounded-full mr-4 bg-gray-300"></div>
        )}
        <div className="w-full">
          {isEditing ? (
            <input
              type="text"
              name="multiplier"
              value={multiplierDetails.multiplierDetails.multiplier || ""}
              onChange={handleInputChange}
              className="text-xl font-bold border border-gray-300 rounded p-2 w-full"
              required
            />
          ) : (
            <h2 className="text-xl font-bold">
              {multiplierDetails.multiplierDetails.multiplier}
            </h2>
          )}
        </div>
      </div>

      <div className="text-sm">
        {multiplierDetails.multiplierDetails.amount && (
          <p className="mb-2">
            <span className="font-semibold">Amount: </span>
            {isEditing ? (
              <input
                type="number"
                name="amount"
                value={multiplierDetails.multiplierDetails.amount}
                onChange={handleInputChange}
                className="border border-gray-300 rounded p-2 w-full"
                required
              />
            ) : (
              multiplierDetails.multiplierDetails.amount
            )}
          </p>
        )}
        {multiplierDetails.multiplierDetails.multiplierDescription && (
          <p className="mb-2">
            <span className="font-semibold">Description: </span>
            {isEditing ? (
              <input
                type="text"
                name="multiplierDescription"
                value={
                  multiplierDetails.multiplierDetails.multiplierDescription
                }
                onChange={handleInputChange}
                className="border border-gray-300 rounded p-2 w-full"
                required
              />
            ) : (
              multiplierDetails.multiplierDetails.multiplierDescription
            )}
          </p>
        )}
      </div>
    </div>
  );
};

export default MultiplierReward;
