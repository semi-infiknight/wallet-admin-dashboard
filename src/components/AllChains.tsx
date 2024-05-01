import { useEffect, useState } from "react";
import chains from "../constants/chains";
import { Card } from "./Card";
import axios from "axios";

interface CoinData {
  id: string;
  current_price: number;
}

const AllChains = () => {
  const mainnetChains = chains.filter((chain) => chain.isMainnet);
  const testnetChains = chains.filter((chain) => !chain.isMainnet);
  const [usdPriceOfCoins, setUsdPriceOfCoins] = useState({
    ETH: 0,
    MATIC: 0,
    BNB: 0,
    AVAX: 0,
  });
  const [apiData, setAPIData] = useState<CoinData[]>([]);
  const [activeTab, setActiveTab] = useState("mainnet");

  function ConnectButton() {
    return <w3m-button />;
  }

  const renderChains = () => {
    const chainsToRender =
      activeTab === "mainnet" ? mainnetChains : testnetChains;
    return chainsToRender.map((chain, index) => (
      <Card
        key={index}
        index={index}
        chain={chain}
        coinPrice={usdPriceOfCoins}
      />
    ));
  };

  const setCoinsData = (_apiData: CoinData[]) => {
    const ethData = _apiData.find((coin: CoinData) => coin.id === "ethereum");
    const maticData = _apiData.find((coin: CoinData) => coin.id === "matic-network");
    const bnbData = _apiData.find((coin: CoinData) => coin.id === "binancecoin");
    const avaxData = _apiData.find((coin: CoinData) => coin.id === "avalanche-2");

    if (ethData && maticData && bnbData && avaxData) {
      setUsdPriceOfCoins({
        ETH: ethData.current_price,
        MATIC: maticData.current_price,
        BNB: bnbData.current_price,
        AVAX: avaxData.current_price,
      });
    }
  };

  const getAPIData = async () => {
    const result = await axios.get(
      // this will only fetch the value of ethereum, avax and bnb as we only need these 3 to show in the cards.
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=ethereum%2Cavalanche-2%2Cbinancecoin%2Cmatic-network"
    );

    setAPIData(result.data);
    setCoinsData(result.data);
  };

  useEffect(() => {
    getAPIData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  console.log("API Data $_$_$_$_$_ = ", apiData);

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
        <div>{ConnectButton()}</div>
      </div>
      <div className="flex flex-wrap">{renderChains()}</div>
    </div>
  );
};

export default AllChains;
