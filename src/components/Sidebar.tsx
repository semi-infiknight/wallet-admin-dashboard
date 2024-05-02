import { useDisconnect } from "wagmi";
import { useNavigate } from "react-router-dom";
import logo from "../assets/walletx.png";

const Sidebar = () => {
  const { disconnectAsync } = useDisconnect();
  const navigate = useNavigate();

  const handleDisconnect = async (e: any) => {
    e.preventDefault();
    await disconnectAsync();
    navigate("/");
  };

  return (
    <div className=" relative h-screen border-r-2 rounded-e-md border-[#1e2025] bg-[#1e2025] max-w-[300px] min-w-[200px]">
      <div className="p-4 h-full">
        <div>
          <img src={logo} alt="WalletX" className="h-8 mx-auto" />
          <p className="text-xs font-semibold text-center">AnalytiX</p>
        </div>

        <div className="mt-4 text-xl font-semibold tracking-wide">Chains</div>

        <button
          onClick={handleDisconnect}
          className="absolute w-[80%] bottom-4 left-1/2 translate-x-[-50%] px-2 py-2 rounded-xl  shadow-md hover:shadow-red-600 text-lg tracking-wider bg-red-500 hover:scale-105"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
