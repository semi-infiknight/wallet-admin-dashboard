import React from "react";
import chains from "../constants/chains";

const AllChains = () => {
  return (
    <div className="w-full p-4">
      <div className="flex flex-wrap ">
        {chains.map((chain: any, index: number) => (
          <div className="p-1 w-full md:w-1/2 lg:w-1/3 xl:w-1/4">
            <div className="border border-neutral-600 rounded p-3 ">
              <div key={index} className="w-fit flex items-center mx-auto mt-2">
                <img
                  src={chain.chainUri}
                  alt={chain.name}
                  className="w-7 h-7 mr-2"
                />
                <span className="font-semibold text-xl">{chain.name}</span>
              </div>
              <p className="my-12 text-center font-semibold text-4xl">0 ETH</p>
              <div className="flex gap-2 mt-2">
                <button className="w-full bg-white text-black rounded py-1 font-semibold">
                  Deposit
                </button>
                <button className="w-full bg-white text-black rounded py-1font-semibold">
                  Withdraw
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllChains;
