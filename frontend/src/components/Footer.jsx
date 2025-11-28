import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-0 bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 text-gray-200">
      
      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-4 gap-12">

        {/* ABOUT */}
        <div className="group">
          <h2 className="text-2xl font-bold text-white mb-4 group-hover:text-yellow-300 transition">
            About This App
          </h2>

          <ul className="mt-4 text-gray-300 text-sm space-y-2">
            {[
              "Create & Publish Blog Posts",
              "Like & Comment on Articles",
              "User Authentication",
              "Dashboard for Stats",
              "Rich Editor Support",
          
            ].map((item) => (
              <li
                key={item}
                className="hover:text-white hover:translate-x-1 transition-all cursor-pointer"
              >
                ✔ {item}
              </li>
            ))}
          </ul>
        </div>

        {/* TECH */}
        <div className="group">
          <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-yellow-300 transition">
            Technologies Used
          </h3>

          <ul className="space-y-2 text-gray-300">
            {[
              "⚡ React (Frontend)",
              "⚡ Tailwind CSS",
              "⚡ Node.js & Express",
              "⚡ MongoDB Atlas",
              "⚡ JWT Authentication",
            ].map((t) => (
              <li
                key={t}
                className="hover:text-white hover:translate-x-1 transition-all cursor-pointer"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* LINKS */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4 hover:text-yellow-300 transition">
            Quick Links
          </h3>

          <ul className="space-y-3">
            {[
              { name: "Home", to: "/" },
              { name: "Create Post", to: "/create" },
              { name: "My Profile", to: "/profile" },
             
            ].map((item) => (
              <li key={item.name}>
                <Link
                  to={item.to}
                  className="hover:text-yellow-300 hover:translate-x-1 transition-all block"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* SOCIAL */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4 hover:text-yellow-300 transition">
            Contact / Social
          </h3>

          <p className="text-gray-300 mb-4">
            Connect with us on social platforms:
          </p>

          <div className="flex gap-6 text-3xl">
            {[
              { icon: "📘", color: "text-blue-400" },
              { icon: "📸", color: "text-pink-400" },
              { icon: "🐦", color: "text-blue-300" },
              { icon: "▶️", color: "text-red-400" },
            ].map((s, i) => (
              <span
                key={i}
                className={`cursor-pointer transition transform 
                  hover:scale-125 hover:${s.color}`}
              >
                {s.icon}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-white/10 text-center py-5 text-gray-300 text-sm">
        © {new Date().getFullYear()}{" "}
        <span className="font-bold text-white hover:text-yellow-300 transition cursor-pointer">
          Blog To Go
        </span>
        . Built with ❤️ using MERN Stack.
      </div>
    </footer>
  );
}
