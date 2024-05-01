import { useEffect, useRef, useState } from "react";
import { ChainType } from "../utils/types";
import { getBalance } from "@wagmi/core";
import { config } from "../main";
import { useAccount, useWriteContract } from "wagmi";
import stealingMEME from "../assets/robingMEME.jpg";
// import { ClipLoader } from "react-spinners";
import {
  biconomyPaymasterAddressAndABI,
  paymasterId,
} from "../constants/paymasterABI";

import { useWeb3ModalState } from "@web3modal/wagmi/react";
import toast from "react-hot-toast";

type WithdrawModalProps = {
  isOpen: boolean;
  onClose: () => void;
  chainDetails: ChainType;
  payMasterBalance: number;
};

const WithdrawModal = ({
  isOpen,
  onClose,
  chainDetails,
  payMasterBalance,
}: WithdrawModalProps) => {
  const { address } = useAccount();
  const [addressBalance, setAddressBalance] = useState<number>();
  const [enteredAmount, setEnteredAmount] = useState<number>(0);
  const { selectedNetworkId } = useWeb3ModalState();

  const { writeContractAsync, error } = useWriteContract();

  const getAddressBalance = async () => {
    const balance = await getBalance(config, {
      address: address as `0x${string}`,
      chainId: chainDetails.chainId,
    });

    setAddressBalance(Number(balance.formatted));
  };

  getAddressBalance();
  console.log(addressBalance);

  const handleWithdraw = async () => {
    console.log("Withdrawing");

    if (
      enteredAmount > 0 &&
      enteredAmount < payMasterBalance &&
      selectedNetworkId &&
      chainDetails.chainId === Number(selectedNetworkId) &&
      paymasterId === address
    ) {
      await writeContractAsync({
        ...biconomyPaymasterAddressAndABI,
        functionName: "withdrawTo",
        args: [address, enteredAmount],
        chainId: chainDetails.chainId,
      });

      onClose();
    } else {
      if (paymasterId !== address) {
        toast.custom(
          (t) => (
            <div
              className={`${
                t.visible ? "animate-enter" : "animate-leave"
              } max-w-md w-80 bg-white shadow-lg rounded-lg pointer-events-auto flex ring-1 ring-black ring-opacity-5`}
            >
              <div className="flex-1 w-0 p-4">
                <div className="flex flex-col justify-center items-center ">
                  <div className="flex-shrink-0 pt-0.5">
                    <img
                      className="h-72 w-72 rounded-xl"
                      src={stealingMEME}
                      alt=""
                    />
                  </div>
                  <p className="text-center">
                    Mr Arjun can only access these secure funds.
                  </p>
                </div>
              </div>
            </div>
          ),
          { duration: 3000 }
        );
      } else {
        toast.error("Please enter a valid amount");
      }
    }
  };

  console.log(error);
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const amount = e.target.value;
    console.log(amount);
    setEnteredAmount(Number(amount));
  };

  const modalRef = useRef<HTMLDivElement>(null);

  const handleClickOutside = (event: MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
      onClose();
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black opacity-50"></div>
          <div
            className="relative z-10 bg-[#1e2025] rounded-lg  shadow-lg min-w-[30rem]"
            ref={modalRef}
          >
            <div className="  px-5 pt-4  ">
              <div className="flex gap-2 items-center ">
                <img
                  src={chainDetails.chainUri}
                  alt=""
                  className="h-8 rounded-full"
                />
                <h2 className="text-2xl text-center  font-semibold">
                  {chainDetails.name}
                </h2>
                <span className="text-sm text-slate-300">{`( ${chainDetails.chainId} )`}</span>
              </div>

              <div className="flex justify-center items-center gap-2 mt-6">
                <div className="relative p-2 pt-4 border rounded-md w-1/2">
                  <span className="absolute text-sm font-semibold bg-[#1e2025] whitespace-nowrap top-[-0.8em] py-[2px] px-2 right-[50%] translate-x-[50%]">
                    Paymaster Balance
                  </span>
                  <p className="font-semibold text-center text-xl">
                    {payMasterBalance}
                  </p>
                </div>

                {/* COMMENTING THIS ACCOUNT BALANCE CAUSE IS NOT USED IN WITHDRAW */}

                {/* <div className="relative p-2 pt-4 border rounded-md w-1/2">
                  <span className="absolute text-sm font-semibold bg-[#1e2025] whitespace-nowrap top-[-0.8em] py-[2px] px-2 right-[50%] translate-x-[50%]">
                    Account Balance
                  </span>
                  <p className="font-semibold text-center text-xl">
                    {" "}
                    <span>
                      {addressBalance === undefined ? (
                        <ClipLoader color="gray" loading={true} size={10} />
                      ) : (
                        <>{Number(addressBalance).toFixed(8)}</>
                      )}
                    </span>
                  </p>
                </div> */}
              </div>

              <div className="mt-6 flex items-center gap-2 border rounded-md relative">
                <span className="absolute font-semibold top-[-0.8em] py-[2px] px-2 left-4 bg-[#1e2025]">
                  Amount
                </span>
                <input
                  onChange={handleInputChange}
                  type="number"
                  className="bg-transparent text-lg tracking-wider text-white pl-4 px-2 py-3 pt-4 flex-grow focus:outline-none"
                />
                <div className="flex items-center gap-2 text-2xl mr-2">
                  {chainDetails.nativeAsset}
                  <img
                    src={chainDetails.chainUri}
                    alt=""
                    className="h-6 rounded-full"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-evenly items-center gap-2 w-full p-2 px-5 mt-2 mb-4">
              <button
                className="bg-[#0f1114] hover:bg-[#26272c] text-white font-semibold py-3 rounded w-full"
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                className=" hover:bg-red-500 bg-red-700 text-white font-semibold py-3 rounded w-full"
                onClick={handleWithdraw}
              >
                Withdraw
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default WithdrawModal;
