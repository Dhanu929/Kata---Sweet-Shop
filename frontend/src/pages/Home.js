import { useEffect, useState } from "react";
import api from "../api";

export default function Home() {
  const [sweets, setSweets] = useState([]);

  const loadSweets = async () => {
    try {
      const res = await api.get("/sweets");
      setSweets(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadSweets();
  }, []);

  const purchase = async (id) => {
    const token = localStorage.getItem("token");
    if (!token) return alert("Please login!");

    await api.post(`/sweets/${id}/purchase`);
    loadSweets();
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-pink-600 mb-6">Available Sweets</h1>

      {sweets.length === 0 && 
        <p className="text-gray-600 text-lg">No sweets available.</p>
      }

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sweets.map((s) => (
          <div key={s._id} className="bg-white shadow-md rounded-xl p-4 hover:shadow-xl transition">

            <h2 className="text-xl font-semibold text-gray-800">{s.name}</h2>
            <p className="text-gray-600 mt-1">Category: {s.category}</p>
            <p className="text-gray-800 font-bold mt-2">₹{s.price}</p>
            <p className="text-sm text-gray-500">Quantity: {s.quantity}</p>

            <button
              onClick={() => purchase(s._id)}
              disabled={s.quantity === 0}
              className={`mt-4 w-full py-2 rounded-lg text-white 
                ${s.quantity === 0 ? "bg-gray-400" : "bg-pink-500 hover:bg-pink-600"}`}
            >
              {s.quantity === 0 ? "Out of Stock" : "Buy Now"}
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}
