"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Dashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    } else {
      setLoading(false);
    }
  }, [router]);

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem("token");
      await fetch("http://localhost:3000/api/v1/logout", {
        method: "DELETE",
        headers: {
          "Authorization": token || "",
        },
      });
      localStorage.removeItem("token");
      router.push("/");
    } catch (error) {
      console.error("Logout failed", error);
      localStorage.removeItem("token");
      router.push("/");
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-black text-white">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <nav className="w-full p-4 bg-white shadow-sm flex justify-between items-center border-b border-gray-200">
        <div className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-600 to-cyan-600">
          Mandirpedia Dashboard
        </div>
        <button 
          onClick={handleLogout}
          className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium"
        >
          Log out
        </button>
      </nav>

      <main className="max-w-5xl mx-auto p-8 mt-10">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome inside!</h1>
          <p className="text-gray-500 mb-8">You have successfully authenticated using the Rails Devise API.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="aspect-square bg-gradient-to-br from-indigo-50 to-fuchsia-50 rounded-xl border border-indigo-100 flex items-center justify-center">
                <span className="text-indigo-300 font-medium text-lg">Feature {i}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
