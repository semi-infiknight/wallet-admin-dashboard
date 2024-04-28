import { useNavigate } from "react-router-dom";
import { useAccount } from "wagmi";
import accounts from "../constants/accountsAccessList";
import { useEffect } from "react";

const Authenticate = () => {
  function ConnectButton() {
    return <w3m-button />;
  }

  const navigate = useNavigate();

  const { address, isConnected } = useAccount();
  const isAddressEligible = accounts.includes(address as `0x ${string}`);

  useEffect(() => {
    if (isAddressEligible) {
      navigate("/dashboard");
    }
  }, [address, accounts]);
  return (
    <>
      <div className=" h-screen w-screen flex  justify-center items-center">
        <div className=" flex flex-col justify-center items-center gap-5">
          {!isAddressEligible && isConnected && (
            <>
              <div className="text-3xl font-semibold tracking-wide text-white text-center ">
                Please choose correct wallet address.
              </div>
            </>
          )}
          {ConnectButton()}
        </div>
      </div>
    </>
  );
};

export default Authenticate;
