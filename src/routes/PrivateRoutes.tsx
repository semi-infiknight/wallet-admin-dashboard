import { Route, Routes } from "react-router-dom";
import Dashboard from "../pages/Dashboard";

const PrivateRoutes = () => (
  <Routes>
    <Route path="/dashboard" element={<Dashboard />} />
  </Routes>
);

export default PrivateRoutes;
