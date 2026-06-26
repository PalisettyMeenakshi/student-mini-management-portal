import { FaTasks, FaClock, FaSpinner, FaCheckCircle } from "react-icons/fa";

function Dashboard({ tasks }) {
  const total = tasks.length;

  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const progress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const Card = ({ title, value, color, icon }) => (
    <div
      className={`${color} text-white rounded-2xl shadow-lg p-6 hover:scale-105 transition duration-300`}
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm font-medium">{title}</p>

          <h2 className="text-3xl font-bold mt-2">
            {value}
          </h2>
        </div>

        <div className="text-4xl opacity-90">
          {icon}
        </div>
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">

      <Card
        title="Total Tasks"
        value={total}
        color="bg-blue-600"
        icon={<FaTasks />}
      />

      <Card
        title="Pending"
        value={pending}
        color="bg-yellow-500"
        icon={<FaClock />}
      />

      <Card
        title="In Progress"
        value={progress}
        color="bg-purple-600"
        icon={<FaSpinner />}
      />

      <Card
        title="Completed"
        value={completed}
        color="bg-green-600"
        icon={<FaCheckCircle />}
      />

    </div>
  );
}

export default Dashboard;