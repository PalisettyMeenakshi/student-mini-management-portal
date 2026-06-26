import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import SearchBar from "./components/SearchBar";
import FilterSort from "./components/FilterSort";
import Loader from "./components/Loader";
import api from "./services/api";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");

  const [editTask, setEditTask] = useState(null);

  // Fetch Tasks from Backend
  const fetchTasks = async () => {
    try {
      setLoading(true);

      const res = await api.get("/tasks", {
        params: {
          search,
          status: statusFilter,
          sort: sortOrder,
        },
      });

      setTasks(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [search, statusFilter, sortOrder]);

  // Add Task
  const addTask = async (task) => {
    try {
      await api.post("/tasks", task);
      toast.success("Task Added Successfully");
      fetchTasks();
    } catch (err) {
      toast.error("Failed to add task");
    }
  };

  // Update Task
  const updateTask = async (id, task) => {
    try {
      await api.put(`/tasks/${id}`, task);
      setEditTask(null);
      toast.success("Task Updated Successfully");
      fetchTasks();
    } catch (err) {
      toast.error("Failed to update task");
    }
  };

  // Delete Task
  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      toast.success("Task Deleted Successfully");
      fetchTasks();
    } catch (err) {
      toast.error("Failed to delete task");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-white transition-all duration-300">
      <Navbar />

      <div className="max-w-7xl mx-auto p-6">
        <Dashboard tasks={tasks} />

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterSort
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
        />

        <TaskForm
          onAdd={addTask}
          onUpdate={updateTask}
          editTask={editTask}
        />

        {loading ? (
          <Loader />
        ) : (
          <TaskList
            tasks={tasks}
            onDelete={deleteTask}
            onEdit={setEditTask}
          />
        )}
      </div>
    </div>
  );
}

export default App;