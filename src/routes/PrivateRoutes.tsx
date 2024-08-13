import { Route, Routes } from "react-router-dom";
import { SnackbarProvider } from "notistack";
import Dashboard from "../pages/Dashboard";
import CreateReward from "../pages/CreateReward";
import Rewards from "../pages/Rewards";
import Tasks from "../pages/Tasks";
import CreateTask from "../pages/CreateTask";

const PrivateRoutes = () => (
  <SnackbarProvider autoHideDuration={3000}>
    <Routes>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/rewards" element={<Rewards />} />
      <Route path="/create-reward" element={<CreateReward />} />
      <Route path="/tasks" element={<Tasks />} />
      <Route path="/create-task" element={<CreateTask />} />
    </Routes>
  </SnackbarProvider>
);

export default PrivateRoutes;
