import logo from "../assets/walletx.png";
const Sidebar = () => {
  return (
    <div className="h-screen border-r-2 rounded-e-md border-[#1e2025] bg-[#1e2025] max-w-[300px] min-w-[200px]">
      <div className="p-4 h-full">
        <div>
          <img src={logo} alt="WalletX" className="h-8 mx-auto" />
          <p className="text-xs font-semibold text-center">AnalytiX</p>
        </div>

        <div className="mt-4 text-xl font-semibold tracking-wide">Chains</div>
      </div>
    </div>
  );
};

export default Sidebar;
