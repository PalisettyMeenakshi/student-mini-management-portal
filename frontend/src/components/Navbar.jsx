import { useEffect, useState } from "react";
import { FaMoon, FaSun, FaTasks } from "react-icons/fa";

function Navbar() {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <nav className="bg-blue-600 dark:bg-gray-900 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <div className="flex items-center gap-3">
          <FaTasks className="text-white text-3xl" />

          <div>
            <h1 className="text-2xl font-bold text-white">
              Student Mini Project Portal
            </h1>
          </div>
        </div>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="flex items-center gap-2 bg-white dark:bg-gray-700 dark:text-white text-gray-800 px-4 py-2 rounded-lg hover:scale-105 transition"
        >
          {darkMode ? <FaSun /> : <FaMoon />}
          {darkMode ? "Light" : "Dark"}
        </button>

      </div>
    </nav>
  );
}

export default Navbar;