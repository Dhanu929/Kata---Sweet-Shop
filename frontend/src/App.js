// src/App.js
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminPage from "./pages/AdminPage";
import { useEffect, useState } from "react";

function Navbar({ dark, setDark }) {
  const location = useLocation();
  const isActive = (path) => (location.pathname === path ? "text-pink-400 font-semibold" : "hover:text-pink-300");

  return (
    <nav className={`shadow-lg p-4 sticky top-0 z-50 transition-colors ${dark ? "bg-gray-900 text-white" : "bg-white text-gray-800"}`}>
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold text-pink-400 flex items-center gap-2">🍬 Sweet Shop</h1>

        <div className="flex items-center gap-6 text-[17px]">
          <Link className={isActive("/")} to="/">Home</Link>
          <Link className={isActive("/login")} to="/login">Login</Link>
          <Link className={isActive("/register")} to="/register">Register</Link>
          <Link className={isActive("/admin")} to="/admin">Admin</Link>

          <button
            onClick={() => {
              // toggle and persist
              const newDark = !dark;
              setDark(newDark);
              if (newDark) document.documentElement.classList.add("dark");
              else document.documentElement.classList.remove("dark");
              localStorage.setItem("theme", newDark ? "dark" : "light");
            }}
            className="px-3 py-1 rounded-lg bg-gray-800 text-white text-sm hover:bg-gray-700"
            aria-label="Toggle dark mode"
          >
            {dark ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  const [dark, setDark] = useState(false);

  // initialize from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const preferDark = saved === "dark";
    setDark(preferDark);
    if (preferDark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, []);

  return (
    <BrowserRouter>
      <Navbar dark={dark} setDark={setDark} />

      {/* PAGE CONTENT */}
      <div className={`container mx-auto p-6 transition-colors ${dark ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-gray-900"}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

