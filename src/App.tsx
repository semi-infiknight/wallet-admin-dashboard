import AllChains from "./components/AllChains";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <div className="flex bg-[#0f1114] text-white ">
      <Sidebar />
      <AllChains />
    </div>
  );
}

export default App;
