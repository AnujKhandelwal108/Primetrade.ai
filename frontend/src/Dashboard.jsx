import { useEffect, useState } from "react";
import API from "./api";

function Dashboard({ setPage }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch {
      setMessage("Session expired. Please login again.");
      logout();
    }
  };

  const createTask = async () => {
    try {
      await API.post("/tasks", { title });
      setTitle("");
      setMessage("Task created");
      fetchTasks();
    } catch {
      setMessage("Failed to create task");
    }
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    setMessage("Task deleted");
    fetchTasks();
  };

  const logout = () => {
    localStorage.removeItem("token");
    setPage("login");
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <>
      <h2>Dashboard</h2>

      <input
        placeholder="New Task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={createTask}>Add Task</button>

      <ul>
        {tasks.map((task) => (
          <li key={task._id}>
            {task.title}
            <button onClick={() => deleteTask(task._id)}> ❌ </button>
          </li>
        ))}
      </ul>

      <p>{message}</p>

      <button onClick={logout}>Logout</button>
    </>
  );
}

export default Dashboard;
