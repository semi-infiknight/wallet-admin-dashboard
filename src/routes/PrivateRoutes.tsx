import { Route, Routes } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import CreateReward from "../pages/CreateReward";

const PrivateRoutes = () => (
  <Routes>
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/rewards" element={<CreateReward />} />
  </Routes>
);

export default PrivateRoutes;
