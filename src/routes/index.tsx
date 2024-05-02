import { useAccount } from "wagmi";
import accounts from "../constants/accountsAccessList";
import PublicRoutes from "./PublicRoutes";
import PrivateRoutes from "./PrivateRoutes";

const AppRoutes = () => {
  const { address } = useAccount();
  const isAddressEligible = accounts.includes(
    (address as `0x ${string}`) || "",
  );

  return (
    <>
      <PublicRoutes />
      {isAddressEligible && <PrivateRoutes />}
    </>
  );
};

export default AppRoutes;
