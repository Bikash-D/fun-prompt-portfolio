import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { FiMoon, FiSun } from "react-icons/fi";

const Header = () => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const links = ["Home", "About", "Projects", "Contact"];

  return (
    <header className="fixed w-full z-50 bg-white dark:bg-gray-900 shadow-md">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-2xl font-bold text-blue-600">Bikash Bhandari</h1>
        <nav>
          <ul className="flex gap-6">
            {links.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className="hover:text-blue-500 transition"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          onClick={toggleTheme}
          className="ml-4 p-2 rounded-full border hover:bg-gray-200 dark:hover:bg-gray-700 transition"
        >
          {darkMode ? <FiSun /> : <FiMoon />}
        </button>
      </div>
    </header>
  );
};

export default Header;

