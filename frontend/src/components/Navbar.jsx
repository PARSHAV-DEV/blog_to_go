import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // SAFE avatar letter
  const avatarLetter = user?.name?.charAt(0)?.toUpperCase() || "?";

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-extrabold tracking-wide hover:opacity-90 transition"
        >
          Blog To Go
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-lg font-medium">

          <Link to="/" className="hover:text-yellow-300 transition">
            Home
          </Link>

          {user ? (
            <>
              <Link to="/create" className="hover:text-yellow-300 transition">
                Create Blog
              </Link>

              <Link to="/profile" className="hover:text-yellow-300 transition">
                My Profile
              </Link>

              {user?.role === "admin" && (
                <Link to="/admin" className="hover:text-yellow-300 transition">
                  Admin Dashboard
                </Link>
              )}

              {/* Avatar bubble */}
              <div className="flex items-center gap-3 bg-white/20 px-4 py-1 rounded-full">
                <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white text-purple-700 font-bold">
                  {avatarLetter}
                </div>
                <span>{user?.name || "User"}</span>
              </div>

              <button
                onClick={handleLogout}
                className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="border px-4 py-2 rounded-lg hover:bg-white hover:text-blue-600 transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div
          className="md:hidden cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="w-8 h-1 bg-white mb-1"></div>
          <div className="w-8 h-1 bg-white mb-1"></div>
          <div className="w-8 h-1 bg-white"></div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white text-gray-800 shadow-xl py-4 px-6 space-y-5 text-lg font-medium">

          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="block hover:text-blue-600"
          >
            Home
          </Link>

          {user ? (
            <>
              <Link
                to="/create"
                onClick={() => setMenuOpen(false)}
                className="block hover:text-blue-600"
              >
                Create Blog
              </Link>

              <Link
                to="/profile"
                onClick={() => setMenuOpen(false)}
                className="block hover:text-blue-600"
              >
                My Profile
              </Link>

              {user?.role === "admin" && (
                <Link
                  to="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="block hover:text-blue-600"
                >
                  Admin Dashboard
                </Link>
              )}

              {/* Avatar */}
              <div className="flex items-center gap-3 bg-gray-200 px-4 py-2 rounded-lg">
                <div className="w-9 h-9 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">
                  {avatarLetter}
                </div>
                <span className="font-medium">{user?.name || "User"}</span>
              </div>

              <button
                onClick={() => {
                  handleLogout();
                  setMenuOpen(false);
                }}
                className="block w-full text-left bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="block border px-4 py-2 rounded-lg hover:bg-gray-100"
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
