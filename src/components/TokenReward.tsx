import React, { useState } from "react";
import { TokenRewardProps } from "../utils/types";

const TokenReward = ({
  reward,
  isEditing,
  handleInputChange,
}: TokenRewardProps) => {
  const [imageError, setImageError] = useState<boolean>(false);

  return (
    <div className="flex-grow bg-white text-black shadow-md rounded-lg mx-4 p-4 border">
      <div className="flex items-center mb-4">
        {reward.tokenDetails.tokenImageUrl && !imageError ? (
          <img
            src={reward.tokenDetails.tokenImageUrl}
            alt={`${reward.tokenDetails.tokenName} logo`}
            className="w-10 h-10 rounded-full mr-4"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-10 h-10 rounded-full mr-4 bg-gray-300"></div>
        )}
        <div>
          {isEditing ? (
            <input
              type="text"
              name="tokenName"
              value={reward.tokenDetails.tokenName || ""}
              onChange={handleInputChange}
              className="text-xl font-bold border border-gray-300 rounded p-2 w-full"
              required
            />
          ) : (
            <h2 className="text-xl font-bold">
              {reward.tokenDetails.tokenName}
            </h2>
          )}
          {isEditing ? (
            <input
              type="text"
              name="tokenSymbol"
              value={reward.tokenDetails.tokenSymbol || ""}
              onChange={handleInputChange}
              className="text-gray-600 border border-gray-300 rounded p-2 w-full"
              required
            />
          ) : (
            <p className="text-gray-600">{reward.tokenDetails.tokenSymbol}</p>
          )}
        </div>
      </div>

      <div className="text-sm">
        {reward.tokenDetails.chainName && (
          <p className="mb-2">
            <span className="font-semibold">Chain Name: </span>
            {isEditing ? (
              <input
                type="text"
                name="chainName"
                value={reward.tokenDetails.chainName}
                onChange={handleInputChange}
                className="border border-gray-300 rounded p-2 w-full"
                required
              />
            ) : (
              reward.tokenDetails.chainName
            )}
          </p>
        )}
        {reward.tokenDetails.chainID && (
          <p className="mb-2">
            <span className="font-semibold">Chain ID: </span>
            {isEditing ? (
              <input
                type="number"
                name="chainID"
                value={reward.tokenDetails.chainID}
                onChange={handleInputChange}
                className="border border-gray-300 rounded p-2 w-full"
                required
              />
            ) : (
              reward.tokenDetails.chainID
            )}
          </p>
        )}
        {reward.tokenDetails.tokenAddress && (
          <p className="mb-2">
            <span className="font-semibold">Token Address: </span>
            {isEditing ? (
              <input
                type="text"
                name="tokenAddress"
                value={reward.tokenDetails.tokenAddress}
                onChange={handleInputChange}
                className="border border-gray-300 rounded p-2 w-full"
                required
              />
            ) : (
              reward.tokenDetails.tokenAddress
            )}
          </p>
        )}
        {reward.tokenDetails.tokenAmount && (
          <p className="mb-2">
            <span className="font-semibold">Token Amount: </span>
            {isEditing ? (
              <input
                type="number"
                name="tokenAmount"
                value={reward.tokenDetails.tokenAmount}
                onChange={handleInputChange}
                className="border border-gray-300 rounded p-2 w-full"
                required
              />
            ) : (
              reward.tokenDetails.tokenAmount
            )}
          </p>
        )}
        {reward.tokenDetails.tokenDecimal && (
          <p className="mb-2">
            <span className="font-semibold">Token Decimal: </span>
            {isEditing ? (
              <input
                type="number"
                name="tokenDecimal"
                value={reward.tokenDetails.tokenDecimal}
                onChange={handleInputChange}
                className="border border-gray-300 rounded p-2 w-full"
                required
              />
            ) : (
              reward.tokenDetails.tokenDecimal
            )}
          </p>
        )}
      </div>
    </div>
  );
};

export default TokenReward;
