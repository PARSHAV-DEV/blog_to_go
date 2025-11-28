// src/components/AdminTimeline.jsx
import React from "react";

export default function AdminTimeline({ activity }) {
  return (
    <div className="mt-4">
      <h2 className="text-3xl font-bold mb-6">Recent Activity</h2>

      {!activity.length && (
        <p className="opacity-80">No recent activity found.</p>
      )}

      <div className="space-y-6">
        {activity.map((item, index) => (
          <div
            key={index}
            className="flex gap-4 items-start bg-white/15 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-md hover:bg-white/20 transition"
          >
            {/* ICON */}
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-lg
                ${
                  item.type === "user"
                    ? "bg-blue-500 text-white"
                    : "bg-yellow-400 text-black"
                }
              `}
            >
              {item.type === "user" ? "👤" : "📝"}
            </div>

            {/* CONTENT */}
            <div className="flex-1">
              <p className="font-medium text-lg">{item.message}</p>
              <p className="text-sm opacity-80 mt-1">
                {new Date(item.date).toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
