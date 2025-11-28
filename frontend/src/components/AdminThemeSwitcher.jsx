// src/components/AdminThemeSwitcher.jsx
import React from "react";

export default function AdminThemeSwitcher({ theme, setTheme, themes }) {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Theme Settings</h2>
      <p className="opacity-80 mb-4">
        Choose a gradient theme for the admin dashboard.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {Object.values(themes).map((t) => (
          <button
            key={t.id}
            onClick={() => setTheme(t.id)}
            className={`relative p-5 rounded-2xl shadow-xl border border-white/20 
              backdrop-blur-xl text-left transition transform hover:-translate-y-1
              ${
                theme === t.id
                  ? "ring-4 ring-yellow-300 scale-105"
                  : "hover:scale-105"
              }`}
          >
            {/* Gradient Preview Box */}
            <div className={`h-24 rounded-xl mb-4 ${t.bg}`}></div>

            {/* Label */}
            <p className="font-semibold text-white">{t.label}</p>

            {/* Active Indicator */}
            {theme === t.id && (
              <span className="absolute top-4 right-4 bg-yellow-300 text-black text-xs px-3 py-1 rounded-full shadow-md">
                Active
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
