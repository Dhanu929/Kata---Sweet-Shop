import { Link, useLocation } from "react-router-dom";

export default function Navbar({ dark, setDark }) {
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path
      ? "text-pink-400 font-bold"
      : "hover:text-pink-300";

  return (
    <nav className="shadow-lg p-4 bg-white dark:bg-gray-800 dark:text-white transition">
      <div className="container mx-auto flex justify-between items-center">

        <h1 className="text-xl font-bold text-pink-500">🍬 Sweet Shop</h1>

        <div className="flex items-center gap-6 text-lg">

          <Link className={isActive("/")} to="/">Home</Link>
          <Link className={isActive("/login")} to="/login">Login</Link>
          <Link className={isActive("/register")} to="/register">Register</Link>
          <Link className={isActive("/admin")} to="/admin">Admin</Link>

          <button
            onClick={() => setDark(!dark)}
            className="px-4 py-1 rounded-lg bg-gray-900 dark:bg-gray-200 
                       text-white dark:text-black font-semibold"
          >
            {dark ? "☀ Light Mode" : "🌙 Dark Mode"}
          </button>

        </div>
      </div>
    </nav>
  );
}
