import { useAccount } from "wagmi";
import accounts from "../constants/accountsAccessList";
import PublicRoutes from "./PublicRoutes";
import PrivateRoutes from "./PrivateRoutes";
import Sidebar from "../components/Sidebar";

const AppRoutes = () => {
  const { address } = useAccount();
  const isAddressEligible = accounts.includes(
    (address as `0x ${string}`) || "",
  );

  return (
    <>
      <PublicRoutes />
      {isAddressEligible && (
        <div className="flex h-screen overflow-hidden">
          <Sidebar />
          <PrivateRoutes />
        </div>
      )}
    </>
  );
};

export default AppRoutes;
