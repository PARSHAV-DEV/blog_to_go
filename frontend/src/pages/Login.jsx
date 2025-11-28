import React, { useState, useContext } from "react";
import api from "../api/api";   // <-- YOU FORGOT THIS
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

const handleLogin = async (e) => {
  e.preventDefault();

  try {
    await login(email, password);
    navigate("/");
  } catch (err) {
    setError(err.response?.data?.msg || "Login failed.");
  }
};




  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-blue-600 to-blue-800 p-6">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-white/20">
        
        <h2 className="text-3xl font-bold text-center text-white mb-6">
          Welcome Back
        </h2>

        {error && (
          <p className="text-red-300 bg-red-900/40 p-2 rounded-md text-center mb-3">
            {error}
          </p>
        )}

        <form onSubmit={handleLogin}>
          <label className="text-white font-medium">Email</label>
          <input
            type="email"
            className="w-full p-3 rounded-lg mb-4 mt-1 bg-white/20 text-white border border-white/30 placeholder-white/70"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label className="text-white font-medium">Password</label>
          <input
            type="password"
            className="w-full p-3 rounded-lg mb-6 mt-1 bg-white/20 text-white border border-white/30 placeholder-white/70"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-white text-blue-600 py-3 rounded-lg font-bold text-lg hover:bg-gray-200 transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-white mt-5">
          Don't have an account?{" "}
          <Link className="text-yellow-300 font-bold hover:underline" to="/register">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
