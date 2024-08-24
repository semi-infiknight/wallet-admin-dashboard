import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TaskCard from "../components/TaskCard";
import { TaskType } from "../utils/types";
import { log } from "../utils/helper";

const Tasks = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [tasks, setTasks] = useState<TaskType[]>([]);
  const [activeTasks, setActiveTasks] = useState<TaskType[]>([]);

  const getTasks = async () => {
    try {
      const response = await axios.get(`${apiUrl}/user/tasks?isActive=false`);

      setTasks(response.data.data.allTasks);
    } catch (error) {
      log("There was an error getting tasks:", error);
    }
  };

  useEffect(() => {
    getTasks();
  }, []);

  const refreshTasks = async () => {
    await getTasks();
  };

  useEffect(() => {
    const currentTime = Date.now();
    const filteredTasks: TaskType[] =
      tasks &&
      tasks.filter((task) => task.isActive && task.expiry > currentTime);

    setActiveTasks(filteredTasks);
  }, [tasks]);

  return (
    <div className="w-full p-4 overflow-y-auto text-white">
      <h2 className="text-3xl font-bold mb-4 text-center border-b pb-2">
        Tasks
      </h2>
      <div>
        <div className="flex gap-4">
          <p className="text-xl w-full p-2 text-center border rounded-md">
            Total Tasks visible to user - <span>{activeTasks.length}</span>
          </p>
          <p className="text-xl w-full p-2 text-center border rounded-md">
            Total Task - <span>{tasks.length}</span>
          </p>
        </div>
        <div>
          <Link
            to="/create-task"
            className="p-2 px-4 bg-blue-400  block mt-4 rounded-md text-xl"
          >
            Create New Task +
          </Link>
        </div>
      </div>

      <div className="mt-4">
        {tasks && tasks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tasks.map((task, index) => (
              <TaskCard key={index} task={task} refreshTasks={refreshTasks} />
            ))}
          </div>
        ) : (
          <p className="tex t-gray-500">No tasks available</p>
        )}
      </div>
    </div>
  );
};

export default Tasks;
