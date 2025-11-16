import { useState } from "react";
import api from "../api";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { username, password });
      localStorage.setItem("token", res.data.token);
      setMsg("Login successful!");
    } catch (err) {
      setMsg("Invalid username or password");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-xl p-8 rounded-xl">

      <h1 className="text-2xl font-bold text-center text-pink-600 mb-6">Login</h1>

      <form onSubmit={login} className="space-y-4">
        
        <input
          className="w-full p-2 border rounded-lg"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          className="w-full p-2 border rounded-lg"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600">
          Login
        </button>

      </form>

      <p className="text-center mt-4 text-gray-600">{msg}</p>

    </div>
  );
}
