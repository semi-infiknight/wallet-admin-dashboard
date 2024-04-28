import AllChains from "../components/AllChains";
import Sidebar from "../components/Sidebar";

const Dashboard = () => {
  return (
    <div className="flex max-h-screen bg-[#0f1114] text-white ">
      <Sidebar />
      <AllChains />
    </div>
  );
};

export default Dashboard;
