import { useEffect, useState } from "react";
import toast from "react-hot-toast";

function TaskForm({ onAdd, onUpdate, editTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");

  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title);
      setDescription(editTask.description);
      setStatus(editTask.status);
    } else {
      setTitle("");
      setDescription("");
      setStatus("Pending");
    }
  }, [editTask]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error("Task title is required");
      return;
    }

    const task = {
      title,
      description,
      status,
    };

    if (editTask) {
      onUpdate(editTask._id, task);
    } else {
      onAdd(task);
    }

    setTitle("");
    setDescription("");
    setStatus("Pending");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-lg rounded-xl p-6 mt-8"
    >
      <h2 className="text-2xl font-bold mb-5">
        {editTask ? "Edit Task" : "Add New Task"}
      </h2>

      <input
        className="w-full border p-3 rounded mb-4"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="w-full border p-3 rounded mb-4"
        rows="4"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <select
        className="w-full border p-3 rounded mb-4"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
        {editTask ? "Update Task" : "Add Task"}
      </button>
    </form>
  );
}

export default TaskForm;