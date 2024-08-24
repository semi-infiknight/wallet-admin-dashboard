import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { RewardType } from "../utils/types";
import { log } from "../utils/helper";
import InternalRewardCard from "../components/InternalRewardCard";
import PartnershipRewardCard from "../components/PartnershipRewardCard";

const Rewards = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [rewards, setRewards] = useState<RewardType[]>([]);
  const [activeRewards, setActiveRewards] = useState<RewardType[]>([]);

  const getRewards = async () => {
    try {
      const response = await axios.get(`${apiUrl}/user/rewards?isActive=false`);

      setRewards(response.data.data.allRewards);
    } catch (error) {
      log("There was an error getting rewards:", error);
    }
  };

  useEffect(() => {
    getRewards();
  }, []);

  const refreshRewards = async () => {
    await getRewards();
  };

  useEffect(() => {
    const currentTime = Date.now();
    const filteredRewards: RewardType[] = rewards.filter(
      (reward) => reward.isActive && reward.expiry > currentTime,
    );

    setActiveRewards(filteredRewards);
  }, [rewards]);

  return (
    <div className="w-full p-4 overflow-y-auto text-white">
      <h2 className="text-3xl font-bold mb-4 text-center border-b pb-2">
        Rewards
      </h2>
      <div>
        <div className="flex gap-4">
          <p className="text-xl w-full p-2 text-center border rounded-md">
            Total Rewards visible to user - <span>{activeRewards.length}</span>
          </p>
          <p className="text-xl w-full p-2 text-center border rounded-md">
            Total Rewards - <span>{rewards.length}</span>
          </p>
        </div>
        <div>
          <Link
            to="/create-reward"
            className="p-2 px-4 bg-blue-400  block mt-4 rounded-md text-xl "
          >
            Create New Reward +
          </Link>
        </div>
      </div>

      <div className="mt-4">
        {rewards && rewards.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rewards.map((reward, index) => {
              if (reward.rewardCardType === "INTERNAL") {
                return (
                  <InternalRewardCard
                    reward={reward}
                    refreshRewards={refreshRewards}
                    key={index}
                  />
                );
              }

              if (reward.rewardCardType === "PARTNERSHIP") {
                return (
                  <PartnershipRewardCard
                    reward={reward}
                    refreshRewards={refreshRewards}
                    key={index}
                  />
                );
              }

              return <></>;
            })}
          </div>
        ) : (
          <p className="text-gray-500">No rewards available</p>
        )}
      </div>
    </div>
  );
};

export default Rewards;
