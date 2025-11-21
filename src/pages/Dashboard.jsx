import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  // ✅ Get user from localStorage
  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ Mock tasks
  const [tasks, setTasks] = useState([
    { id: 1, title: "Task 1", completed: false },
    { id: 2, title: "Task 2", completed: true },
  ]);

  // ✅ Logout function
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">
            Welcome, {user?.name || "User"}!
          </h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>

        <h2 className="text-xl font-semibold mb-4">Your Tasks</h2>
        <ul>
          {tasks.map((task) => (
            <li
              key={task.id}
              className={`p-2 border-b flex justify-between items-center ${
                task.completed ? "bg-green-100" : "bg-white"
              }`}
            >
              <span>{task.title}</span>
              <span>{task.completed ? "✅ Done" : "❌ Pending"}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}