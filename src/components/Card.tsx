/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { ethers } from "ethers";
import { paymasterABI } from "../constants/paymasterABI";
import DepositModal from "./DepositModal";
import { switchChain } from "@wagmi/core";
import { useWeb3ModalState } from "@web3modal/wagmi/react";
import { config } from "../main";
import WithdrawModal from "./WithdrawModal";
import { useGasPrice } from "wagmi";
import { ClipLoader } from "react-spinners";

const paymasterId = "0x2723A2756ecb99b3B50f239782876fB595728AC0";
const biconomyPaymasterAddress = "0x00000f79B7FaF42EEBAdbA19aCc07cD08Af44789";

export const Card = ({ index, chain, coinPrice }: any) => {
  const [balance, setBalance] = useState<any>(0);
  const [isDepositModalOpen, setIsDepositModalOpen] = useState<boolean>(false);
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] =
    useState<boolean>(false);
  const [estNumOfGasLessTsx, setEstNumOfGasLessTsx] = useState<number>(0);
  const { selectedNetworkId } = useWeb3ModalState();

  const { data: gasPrice } = useGasPrice({
    chainId: chain.chainId,
  });

  console.log("+)__+_+_+_)+))_)_+)_++ Gas Price  ====", gasPrice);

  //edit here
  // Find the coin price from the coinPrice object
  const coinPriceInUSD = coinPrice[chain.nativeAsset.toUpperCase()] || 0;

  console.log("This is coin price ", coinPriceInUSD);

  // Calculate the value in USD based on the coin price and the balance
  const coinValueInUSD = (balance * coinPriceInUSD).toFixed(2);

  const switchWalletChainID = async () => {
    if (chain.chainId !== Number(selectedNetworkId)) {
      const result = await switchChain(config, {
        chainId: chain.chainId,
      });
      console.log(result);
    }
  };

  const openDepositModal = async () => {
    await switchWalletChainID();
    setIsDepositModalOpen(true);
  };
  const closeDepositModal = () => {
    setIsDepositModalOpen(false);
  };

  const openWithdrawModal = async () => {
    await switchWalletChainID();
    setIsWithdrawModalOpen(true);
  };

  const closeWithdrawModal = () => {
    setIsWithdrawModalOpen(false);
  };

  const estimateGasLessTransactions = () => {
    if (gasPrice && balance) {
      const gasPerTsx = 21000 * Number(gasPrice); // this is in wei
      const numOfGaslessTsx = (balance * 10 ** 18) / gasPerTsx;
      setEstNumOfGasLessTsx(parseInt(numOfGaslessTsx.toString()));
      console.log("This is est of gasless tsx ", numOfGaslessTsx);
    }
  };

  const getBalance = async (rpc: string) => {
    console.log("This is get Balanc start ");

    const provider = new ethers.providers.JsonRpcProvider(rpc);

    const paymasterContract = new ethers.Contract(
      biconomyPaymasterAddress,
      paymasterABI,
      provider
    );

    let balance = await paymasterContract.getBalance(paymasterId);

    balance = ethers.utils.formatUnits(balance, 18);

    setBalance(Number(balance).toFixed(6).toString());
    console.log("This is get Balanc end ");
  };

  useEffect(() => {
    console.log("Chians ", chain);
    getBalance(chain.rpc);
    estimateGasLessTransactions();
  }, [chain.rpc, chain.chainId, balance]);

  return (
    <>
      <div className="p-2 w-full md:w-1/2 lg:w-1/3 xl:w-1/4 ">
        <div
          className="bg-[#1e2025] rounded-lg p-3 shadow-lg"
          style={{ boxShadow: `0px 8px 15px ${chain.accentColor}33` }}
        >
          <div key={index} className="w-fit flex items-center mx-auto mt-2">
            <img
              src={chain.chainUri}
              alt={chain.name}
              className="w-7 h-7 mr-2 rounded-full"
            />
            <span className="font-semibold text-xl">{chain.name}</span>
          </div>
          <p className="my-10 text-center font-semibold text-3xl flex flex-col">
            {balance} <span className="text-2xl">{chain.nativeAsset}</span>
            <p className="text-sm opacity-60">
              (USD <span>{coinValueInUSD}</span>)
            </p>
          </p>

          {/* // add this on top and use the gas symbol  */}

          <div className="flex justify-center items-center gap-2 my-3">
            <div className="relative p-2 pt-4 border rounded-md w-1/2">
              <span className="absolute text-sm font-semibold bg-[#1e2025] whitespace-nowrap top-[-0.8em] py-[2px] px-2 right-[50%] translate-x-[50%]">
                Gas Price (wei)
              </span>
              <p className="font-semibold text-center ">
                {isNaN(Number(gasPrice)) ? (
                  <ClipLoader color="gray" loading={true} size={18} />
                ) : (
                  <span>{Number(gasPrice)}</span>
                )}
              </p>
            </div>

            <div className="relative p-2 pt-4 border rounded-md w-1/2">
              <span className="absolute text-sm font-semibold bg-[#1e2025] whitespace-nowrap top-[-0.8em] py-[2px] px-2 right-[50%] translate-x-[50%]">
                Est Gasless Tx
              </span>
              <p className="font-semibold text-center text-lg">
                {estNumOfGasLessTsx === 0 ? (
                  <ClipLoader color="gray" loading={true} size={18} />
                ) : (
                  <span>~ {estNumOfGasLessTsx}</span>
                )}
              </p>
            </div>
          </div>

          <div className="flex gap-2 mt-2">
            <button
              onClick={async () => openWithdrawModal()}
              className="w-full hover:bg-gray-200 bg-white text-black rounded py-1 font-semibold"
            >
              Withdraw
            </button>
            <button
              onClick={async () => openDepositModal()}
              className="w-full hover:bg-gray-200 bg-white text-black rounded py-1 font-semibold"
            >
              Deposit
            </button>
          </div>
        </div>
      </div>

      {isDepositModalOpen && (
        <DepositModal
          chainDetails={chain}
          isOpen={isDepositModalOpen}
          onClose={() => closeDepositModal()}
          payMasterBalance={balance}
        />
      )}
      {isWithdrawModalOpen && (
        <WithdrawModal
          chainDetails={chain}
          isOpen={isWithdrawModalOpen}
          onClose={() => closeWithdrawModal()}
          payMasterBalance={balance}
        />
      )}
    </>
  );
};
