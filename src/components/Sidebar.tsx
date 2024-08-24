import { useDisconnect } from "wagmi";
import { Link, useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/walletx.png";

const Sidebar = () => {
  const { disconnectAsync } = useDisconnect();
  const navigate = useNavigate();
  const location = useLocation();

  const handleDisconnect = async (e: any) => {
    e.preventDefault();
    await disconnectAsync();
    navigate("/");
  };

  return (
    <div className=" sticky h-screen border-r-2 rounded-e-md text-white bg-[#1e2025] max-w-[300px] min-w-[200px]">
      <div className="p-4 h-full">
        <div>
          <img src={logo} alt="WalletX" className="h-8 mx-auto" />
          <p className="text-xs font-semibold text-center">AnalytiX</p>
        </div>

        <div className="mt-12 flex flex-col gap-4 text-xl font-semibold tracking-wide">
          <Link
            className={location.pathname === "/dashboard" ? "" : "opacity-50"}
            to={"/"}
          >
            Chains
          </Link>
          <Link
            className={location.pathname === "/rewards" ? "" : "opacity-50"}
            to={"/rewards"}
          >
            Rewards
          </Link>
          <Link
            className={location.pathname === "/tasks" ? "" : "opacity-50"}
            to={"/tasks"}
          >
            Tasks
          </Link>
        </div>
        <div
          onClick={handleDisconnect}
          className="absolute w-[80%] bottom-4 left-1/2 translate-x-[-50%] px-2 py-2 rounded-xl  shadow-md duration-300 hover:shadow-red-600 text-lg tracking-wider bg-red-500 hover:scale-105 text-center cur"
        >
          Logout
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
