import { useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import Stats from "../components/Stats";
import Filters from "../components/Filters";
import TaskCard from "../components/TaskCard";
import TaskModal from "../components/TaskModal";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [filters, setFilters] = useState({
    status: "all",
    search: "",
    sortBy: "newest",
  });

  // Fetch tasks whenever filters change
  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.status !== "all") params.status = filters.status;
      if (filters.search) params.search = filters.search;
      if (filters.sortBy) params.sortBy = filters.sortBy;

      const { data } = await api.get("/tasks", { params });
      setTasks(data);
    } catch (err) {
      toast.error("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchStats = async () => {
    try {
      const { data } = await api.get("/tasks/stats/summary");
      setStats(data);
    } catch (err) {
      // stats are non-critical, fail silently
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  useEffect(() => {
    fetchStats();
  }, [tasks]);

  const handleToggle = async (id) => {
    try {
      await api.patch(`/tasks/${id}/toggle`);
      fetchTasks();
    } catch (err) {
      toast.error("Could not update task");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await api.delete(`/tasks/${id}`);
      toast.success("Task deleted");
      fetchTasks();
    } catch (err) {
      toast.error("Could not delete task");
    }
  };

  const handleDeleteCompleted = async () => {
    if (!window.confirm("Delete all completed tasks?")) return;
    try {
      const { data } = await api.delete("/tasks/completed/all");
      toast.success(data.message);
      fetchTasks();
    } catch (err) {
      toast.error("Could not delete completed tasks");
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  const handleAddNew = () => {
    setEditingTask(null);
    setShowModal(true);
  };

  const handleSave = async (taskData) => {
    try {
      if (editingTask) {
        await api.put(`/tasks/${editingTask._id}`, taskData);
        toast.success("Task updated");
      } else {
        await api.post("/tasks", taskData);
        toast.success("Task added");
      }
      setShowModal(false);
      fetchTasks();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not save task");
    }
  };

  return (
    <div>
      <Navbar />

      <div className="dashboard">
        <Stats stats={stats} />

        <div className="dashboard__toolbar">
          <Filters filters={filters} setFilters={setFilters} />
          <div className="dashboard__toolbar-buttons">
            <button className="btn btn--primary" onClick={handleAddNew}>
              + Add Task
            </button>
            <button className="btn btn--outline" onClick={handleDeleteCompleted}>
              Clear Completed
            </button>
          </div>
        </div>

        {loading ? (
          <p className="loading-text">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="empty-text">No tasks found. Add your first task!</p>
        ) : (
          <div className="task-grid">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onToggle={handleToggle}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <TaskModal
          existingTask={editingTask}
          onClose={() => setShowModal(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

export default Dashboard;
