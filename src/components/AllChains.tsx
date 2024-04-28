import { useState } from "react";
import chains from "../constants/chains";
import { Card } from "./Card";

const AllChains = () => {
  const mainnetChains = chains.filter((chain) => chain.isMainnet);
  const testnetChains = chains.filter((chain) => !chain.isMainnet);

  const [activeTab, setActiveTab] = useState("mainnet");

  function ConnectButton() {
    return <w3m-button/>;
  }

  const renderChains = () => {
    const chainsToRender =
      activeTab === "mainnet" ? mainnetChains : testnetChains;
    return chainsToRender.map((chain, index) => (
      <Card key={index} index={index} chain={chain} />
    ));
  };

  return (
    <div className="max-h-screen overflow-y-scroll w-full p-4">
      <div className="flex justify-between mb-4">
        <div>
          <button
            className={`mr-2 px-3 py-1 font-semibold ${
              activeTab === "mainnet"
                ? "border-b-2 text-white"
                : "text-gray-500"
            }`}
            onClick={() => setActiveTab("mainnet")}
          >
            Mainnet
          </button>
          <button
            className={`px-3 py-1 font-semibold ${
              activeTab === "testnet"
                ? "border-b-2 text-white"
                : "text-gray-500"
            }`}
            onClick={() => setActiveTab("testnet")}
          >
            Testnet
          </button>
        </div>
        <div>
          {ConnectButton()} 
        </div>
      </div>
      <div className="flex flex-wrap">{renderChains()}</div>
    </div>
  );
};

export default AllChains;
