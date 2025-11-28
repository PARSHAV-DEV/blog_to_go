// src/components/AdminCharts.jsx
import React from "react";
import {
  Line,
  Bar,
  Pie
} from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  BarElement,
  Tooltip,
  Legend
);

export default function AdminCharts({ users, posts }) {
  // ---- Extract Data ----
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  const usersByMonth = Array(12).fill(0);
  const postsByMonth = Array(12).fill(0);

  users.forEach((u) => {
    const m = new Date(u.createdAt).getMonth();
    usersByMonth[m]++;
  });

  posts.forEach((p) => {
    const m = new Date(p.createdAt).getMonth();
    postsByMonth[m]++;
  });

  const roleCount = {
    user: users.filter((u) => u.role === "user").length,
    admin: users.filter((u) => u.role === "admin").length
  };

  return (
    <div className="grid lg:grid-cols-2 gap-10">
      
      {/* USERS LINE CHART */}
      <div className="bg-white/20 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/30">
        <h2 className="text-xl font-bold mb-4">New Users Per Month</h2>
        <Line
          data={{
            labels: months,
            datasets: [
              {
                label: "Users",
                data: usersByMonth,
                borderColor: "#ffde59",
                backgroundColor: "rgba(255, 222, 89, 0.3)",
                tension: 0.3
              }
            ]
          }}
          height={130}
        />
      </div>

      {/* POSTS BAR CHART */}
      <div className="bg-white/20 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/30">
        <h2 className="text-xl font-bold mb-4">Posts Per Month</h2>
        <Bar
          data={{
            labels: months,
            datasets: [
              {
                label: "Posts",
                data: postsByMonth,
                backgroundColor: "rgba(255, 99, 132, 0.6)",
                borderColor: "rgb(255, 99, 132)",
                borderWidth: 1
              }
            ]
          }}
          height={130}
        />
      </div>

      {/* ROLE PIE CHART */}
      <div className="bg-white/20 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/30 col-span-1 lg:col-span-2">
        <h2 className="text-xl font-bold mb-4">User Role Distribution</h2>
        <div className="max-w-md mx-auto">
          <Pie
            data={{
              labels: ["Users", "Admins"],
              datasets: [
                {
                  data: [roleCount.user, roleCount.admin],
                  backgroundColor: [
                    "rgba(54, 162, 235, 0.6)",
                    "rgba(255, 206, 86, 0.6)"
                  ],
                  borderColor: [
                    "rgba(54, 162, 235, 1)",
                    "rgba(255, 206, 86, 1)"
                  ]
                }
              ]
            }}
          />
        </div>
      </div>

    </div>
  );
}
