import { FaEdit, FaTrash, FaCalendarAlt } from "react-icons/fa";

function TaskCard({ task, onDelete, onEdit }) {
  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-500";
      case "In Progress":
        return "bg-blue-500";
      case "Completed":
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      onDelete(task._id);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 border border-gray-200 dark:border-gray-700">

      <div className="flex justify-between items-start">

        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            {task.title}
          </h2>

          <p className="text-gray-600 dark:text-gray-300 mt-3">
            {task.description}
          </p>
        </div>

        <span
          className={`${getStatusColor(
            task.status
          )} text-white px-3 py-1 rounded-full text-sm font-semibold`}
        >
          {task.status}
        </span>

      </div>

      <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mt-5">

        <FaCalendarAlt />

        <span className="text-sm">
          {new Date(task.createdAt).toLocaleString()}
        </span>

      </div>

      <div className="flex gap-3 mt-6">

        <button
          onClick={() => onEdit(task)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
        >
          <FaEdit />
          Edit
        </button>

        <button
          onClick={handleDelete}
          className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
        >
          <FaTrash />
          Delete
        </button>

      </div>

    </div>
  );
}

export default TaskCard;