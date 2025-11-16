import { useEffect, useState } from "react";
import api from "../api";

export default function AdminPage() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");

  const [sweets, setSweets] = useState([]);

  // CHECK ADMIN
  const checkAdmin = async () => {
    try {
      const res = await api.get("/auth/me");
      setIsAdmin(res.data.role === "admin");
    } catch {
      setIsAdmin(false);
    }
    setLoading(false);
  };

  const loadSweets = async () => {
    const res = await api.get("/sweets");
    setSweets(res.data);
  };

  const addSweet = async () => {
    try {
      await api.post("/sweets", { name, category, price, quantity });
      setMessage("Sweet added!");
      loadSweets();
    } catch (err) {
      setMessage(err.response?.data?.error || "Adding sweet failed");
    }
  };

  useEffect(() => {
    checkAdmin();
    loadSweets();
  }, []);

  if (loading) return <p className="text-center mt-10">Checking admin...</p>;

  if (!isAdmin)
    return (
      <p className="text-center mt-10 text-red-500 text-2xl font-bold">
        ❌ Admin only
      </p>
    );

  return (
    <div>
      <h1 className="text-4xl font-bold text-pink-600 mb-6">Admin Panel</h1>

      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-2xl mb-4">Add Sweet</h2>

        <input className="w-full p-2 border mb-2"
          placeholder="Name" value={name}
          onChange={(e)=>setName(e.target.value)} />

        <input className="w-full p-2 border mb-2"
          placeholder="Category" value={category}
          onChange={(e)=>setCategory(e.target.value)} />

        <input className="w-full p-2 border mb-2"
          placeholder="Price" value={price}
          onChange={(e)=>setPrice(e.target.value)} />

        <input className="w-full p-2 border mb-2"
          placeholder="Quantity" value={quantity}
          onChange={(e)=>setQuantity(e.target.value)} />

        <button onClick={addSweet}
          className="w-full bg-pink-500 text-white p-2 rounded">
          Add Sweet
        </button>

        {message && <p className="mt-3">{message}</p>}
      </div>
    </div>
  );
}
