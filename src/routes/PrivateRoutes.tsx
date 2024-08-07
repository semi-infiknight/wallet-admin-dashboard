import { Route, Routes } from "react-router-dom";
import { SnackbarProvider } from "notistack";
import Dashboard from "../pages/Dashboard";
import CreateReward from "../pages/CreateReward";

const PrivateRoutes = () => (
  <SnackbarProvider autoHideDuration={3000}>
    <Routes>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/rewards" element={<CreateReward />} />
    </Routes>
  </SnackbarProvider>
);

export default PrivateRoutes;
