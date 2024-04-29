import { useEffect, useRef, useState } from "react";
import { ChainType } from "../utils/types";
import { getBalance } from "@wagmi/core";
import { config } from "../main";
import { useAccount, useWriteContract } from "wagmi";
import { ClipLoader } from "react-spinners";
import {
  biconomyPaymasterAddressAndABI,
  paymasterId,
} from "../constants/paymasterABI";

import { useWeb3ModalState } from "@web3modal/wagmi/react";
import { parseEther } from "viem";

type DepositModalProps = {
  isOpen: boolean;
  onClose: () => void;
  chainDetails: ChainType;
  payMasterBalance: number;
};

const DepositModal = ({
  isOpen,
  onClose,
  chainDetails,
  payMasterBalance,
}: DepositModalProps) => {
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

  const handleDeposit = async () => {
    console.log("Depositing");

    if (
      addressBalance &&
      addressBalance > 0 &&
      enteredAmount > 0 &&
      enteredAmount < addressBalance &&
      selectedNetworkId &&
      chainDetails.chainId === Number(selectedNetworkId)
    ) {
      await writeContractAsync({
        ...biconomyPaymasterAddressAndABI,
        functionName: "depositFor",
        args: [paymasterId],
        value: parseEther(String(enteredAmount)),
        chainId: chainDetails.chainId,
      });

      onClose();
    } else {
      console.log(addressBalance, enteredAmount);
      window.alert("Please enter a valid amount");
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
            <div className="px-5 pt-4">
              <div className="flex justify-center items-center ">
                <img src={chainDetails.chainUri} alt="" className="h-10" />
                <h2 className="text-2xl text-center  font-semibold">
                  {chainDetails.name}
                </h2>
                <span className="text-sm">{chainDetails.chainId}</span>
              </div>

              <div>
                <p>
                  Paymaster Balance <span>{payMasterBalance}</span>
                </p>
                <p>
                  Account Balance
                  <span>
                    {addressBalance === undefined ? (
                      <ClipLoader color="gray" loading={true} size={10} />
                    ) : (
                      <>{Number(addressBalance).toFixed(8)}</>
                    )}
                  </span>
                </p>
              </div>
              <hr className="my-2 opacity-20 w-[80%] mx-auto" />

              <div>
                <input
                  onChange={handleInputChange}
                  type="number"
                  className="bg-transparent text-white border rounded-md h-10 px-2 py-2"
                />
              </div>
            </div>

            <div className="flex justify-evenly items-center gap-2 w-full px-2 py-2">
              <button
                className="bg-[#0f1114] hover:bg-[#26272c] text-white font-semibold py-2 px-4 rounded w-full"
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                className="bg-[#0f1114] hover:bg-blue-500 text-white font-semibold py-2 px-4 rounded w-full"
                onClick={handleDeposit}
              >
                Deposit
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DepositModal;
