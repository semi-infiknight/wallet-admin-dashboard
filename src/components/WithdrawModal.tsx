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
      console.log(addressBalance, enteredAmount);
      window.alert(
        "Please enter a valid amount, Only Arjun can withdraw from the pool"
      );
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
            className="relative z-10 bg-[#1e2025] rounded-lg  shadow-lg"
            ref={modalRef}
          >
            <div className="  px-5 pt-4  ">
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
                className="bg-[#0f1114] hover:bg-red-500 text-white font-semibold py-2 px-4 rounded w-full"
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
