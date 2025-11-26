import React, { useState, useEffect } from "react";
import TaskCard from "../components/TaskCard";
import { Plus, Filter } from "lucide-react";
import { getTasks, createTask } from "../auth/authService"; // add createTask API call if available

function Tasks() {
  const [filter, setFilter] = useState("all");
  const [tasks, setTasks] = useState([]);

  // Fetch tasks safely in useEffect
  useEffect(() => {
    const fetchTasks = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const data = await getTasks(token);
        setTasks(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchTasks();
  }, []);

  // Add a new task
  const addNewTask = async () => {
    const title = prompt("Enter task title:");
    if (!title) return;

    const newTask = {
      title,
      category: "General",
      priority: "medium",
      deadline: new Date().toISOString(),
    };

    // Optimistically update UI
    setTasks((prev) => [newTask, ...prev]);

    // Save to server if API exists
    const token = localStorage.getItem("token");
    if (token && createTask) {
      try {
        await createTask(token, newTask);
        // Refetch tasks to ensure state is consistent with backend
        const data = await getTasks(token);
        setTasks(data);
      } catch (err) {
        console.error(err);
      }
    }
  };

  const filteredTasks =
    filter === "all"
      ? tasks
      : tasks.filter((t) => t.priority.toLowerCase() === filter);

  return (
    <div className="tasks-page fade-in">
      <div className="page-header">
        <h2 className="page-title">My Tasks</h2>
        <button className="btn-primary" onClick={addNewTask}>
          <Plus size={18} /> New Task
        </button>
      </div>

      <div className="filter-bar">
        <button className="filter-btn">
          <Filter size={18} /> Filter
        </button>
        <div className="priority-filters">
          {["all", "high", "medium", "low"].map((p) => (
            <button
              key={p}
              className={filter === p ? "active" : ""}
              onClick={() => setFilter(p)}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="task-list">
        {filteredTasks.map((task, index) => (
          <TaskCard
            key={task._id || index}
            title={task.title}
            category={task.category}
            priority={task.priority}
            deadline={task.deadline}
          />
        ))}
      </div>
    </div>
  );
}

export default Tasks;
