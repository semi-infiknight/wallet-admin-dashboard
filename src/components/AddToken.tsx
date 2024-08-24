import { useEffect, useState } from "react";
import axios from "axios";
import { log } from "../utils/helper";

const AddToken = ({ saveReward }: any) => {
  const [chains, setChains] = useState([]);
  const [selectedChain, setSelectedChain] = useState<any | null>(null);
  const [tokens, setTokens] = useState<any[]>([]);
  const [selectedToken, setSelectedToken] = useState<any | null>(null);
  const [tokenAmount, setTokenAmount] = useState(0);
  const [isCreatingNewToken, setIsCreatingNewToken] = useState(false);

  useEffect(() => {
    const fetchChains = async () => {
      try {
        const response = await axios.get("https://getwalletx.com/chains.json");

        setChains(response.data.supportedChains);
      } catch (error) {
        log("Error fetching chains:", error);
      }
    };

    fetchChains();
  }, []);

  const fetchTokens = async (chainId: any) => {
    try {
      const response = await axios.get("https://getwalletx.com/tokens.json");

      setTokens(response.data[chainId] || []);
    } catch (error) {
      log("Error fetching tokens:", error);
    }
  };

  const handleChainChange = (chain: any) => {
    setSelectedChain(chain);
    fetchTokens(chain.chainId);
  };

  const handleTokenSelect = (token: any) => {
    const getSelectedToken: any = tokens.find(
      (t) => t.address === token.address,
    );

    setSelectedToken(getSelectedToken);
  };

  const handleSaveToken = (e: any) => {
    e.preventDefault();
    const tokenData: any = {
      rewardType: "TOKENREWARD",
      tokenDetails: {
        tokenImageUrl: selectedToken?.logo,
        tokenName: selectedToken?.name,
        tokenSymbol: selectedToken?.symbol,
        chainName: selectedChain?.name,
        chainID: selectedChain?.chainId,
        tokenAddress: selectedToken?.address,
        tokenAmount,
        tokenDecimal: selectedToken?.decimal,
      },
    };

    saveReward(tokenData, "TOKENREWARD");
    setIsCreatingNewToken(false);
  };

  const handleCreateNewToken = () => {
    setIsCreatingNewToken(true);
  };

  return (
    <div className="mt-4">
      <div className="flex space-x-4">
        <button
          onClick={(e: any) => {
            e.preventDefault();
            setIsCreatingNewToken(false);
          }}
          className={`w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 ${
            !isCreatingNewToken && "bg-blue-600 "
          }`}
        >
          Select from available tokens
        </button>
        <button
          onClick={handleCreateNewToken}
          className={`w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 ${
            isCreatingNewToken && "bg-blue-600 "
          }`}
        >
          Create new
        </button>
      </div>

      {!isCreatingNewToken && (
        <div>
          <div className="mt-4">
            <label className="font-semibold">Select Chain: </label>

            <div className="flex flex-wrap gap-2 pt-2">
              {chains.map((chain: any) => (
                <p
                  onClick={() => handleChainChange(chain)}
                  className={`p-1 px-2 rounded text-black ${
                    selectedChain?.chainId === chain.chainId
                      ? "bg-blue-500 text-white"
                      : "bg-white text-black "
                  }`}
                  key={chain.chainId}
                >
                  {chain.name}
                  {/* ${selectedChain && selectedChain.chainId !== chain.chainId && "hidden"} */}
                </p>
              ))}
            </div>
          </div>

          {tokens.length > 0 && (
            <div className="mt-4">
              <label className="font-semibold">Select Token: </label>
              <div className="flex flex-wrap gap-2 pt-2">
                {tokens.map((token: any) => (
                  <div
                    onClick={() => handleTokenSelect(token)}
                    className={`p-1 px-2 rounded  ${
                      selectedToken?.name === token.name
                        ? "bg-blue-500 text-white"
                        : "bg-white text-black "
                    }`}
                    key={token.address}
                  >
                    {token.name} ({token.symbol})
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedChain && selectedToken && (
            <div className="mt-4">
              <label className="font-semibold">Token Amount: </label>
              <input
                type="number"
                name="tokenAmount"
                placeholder="Enter token Amount"
                className="p-1 rounded"
                value={tokenAmount}
                onChange={(e: any) => setTokenAmount(e.target.value)}
                required
              />
            </div>
          )}

          {selectedChain && selectedToken && (
            <button
              className="bg-green-500 p-2 rounded px-4 mt-4 text-white block mx-auto"
              onClick={handleSaveToken}
            >
              {" "}
              Save{" "}
            </button>
          )}
        </div>
      )}

      {isCreatingNewToken && (
        <div className="mt-4">
          <h3 className="text-center font-semibold">Create New Token</h3>
          <form className="mt-4 flex flex-col gap-2">
            <div className="w-full">
              <label>Token Image URL: </label>
              <input
                type="text"
                name="tokenImageUrl"
                placeholder="Enter token image URL"
                className="p-1 rounded"
              />
            </div>
            <div>
              <label>Token Name: </label>
              <input
                type="text"
                name="tokenName"
                placeholder="Enter token name"
                className="p-1 rounded"
              />
            </div>
            <div>
              <label>Token Symbol: </label>
              <input
                type="text"
                name="tokenSymbol"
                placeholder="Enter token symbol"
                className="p-1 rounded"
              />
            </div>
            <div>
              <label>Chain Name: </label>
              <input
                type="text"
                name="chainName"
                placeholder="Enter chain name"
                className="p-1 rounded"
              />
            </div>
            <div>
              <label>Chain ID: </label>
              <input
                type="text"
                name="chainID"
                placeholder="Enter chain ID"
                className="p-1 rounded"
              />
            </div>
            <div>
              <label>Token Address: </label>
              <input
                type="text"
                name="tokenAddress"
                placeholder="Enter token address"
                className="p-1 rounded"
              />
            </div>
            <div>
              <label>Token Amount: </label>
              <input
                type="number"
                name="tokenAmount"
                placeholder="Enter token amount"
                className="p-1 rounded"
              />
            </div>
            <div>
              <label>Token Decimal: </label>
              <input
                type="number"
                name="tokenDecimal"
                placeholder="Enter token decimal"
                className="p-1 rounded"
              />
            </div>
            <button
              type="submit"
              className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
            >
              Save Token
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default AddToken;
