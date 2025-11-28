import React, { useEffect, useState, useContext } from "react";
import api from "../api/api";
import PostCard from "../components/PostCard";
import { AuthContext } from "../context/AuthContext";

export default function Home() {
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [userStats, setUserStats] = useState({
    totalPosts: 0,
    totalLikes: 0,
    totalComments: 0,
  });

  const [search, setSearch] = useState("");

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    const res = await api.get("/posts");
    setPosts(res.data);

    if (user) {
      const userPosts = res.data.filter((p) => p.author?._id === user.id);

      const totalLikes = userPosts.reduce(
        (sum, post) => sum + (post.likes?.length || 0),
        0
      );

      const totalComments = userPosts.reduce(
        (sum, post) => sum + (post.comments?.length || 0),
        0
      );

      setUserStats({
        totalPosts: userPosts.length,
        totalLikes,
        totalComments,
      });
    }
  };

  const filteredPosts = posts.filter((p) => {
    const q = search.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      (p.author?.name || "").toLowerCase().includes(q) ||
      (p.tags || []).some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 pt-10 pb-20">

      {/* ===========================
          USER DASHBOARD CARDS
      ============================ */}
      {user && (
        <div className="max-w-7xl mx-auto px-6 mb-10">
        
          <div className="grid md:grid-cols-3 gap-6">
            <DashboardCard label="My Posts" value={userStats.totalPosts} color="from-yellow-300 to-yellow-500" />
            <DashboardCard label="Total Likes" value={userStats.totalLikes} color="from-pink-300 to-pink-500" />
            <DashboardCard label="My Comments" value={userStats.totalComments} color="from-blue-300 to-blue-500" />
          </div>
        </div>
      )}

      {/* ===========================
          SEARCH + POSTS SECTION
      ============================ */}
      <div className="max-w-7xl mx-auto px-6">

        {/* Header + Search */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <h2 className="text-3xl font-bold text-white drop-shadow-lg">
            Latest Blog Posts
          </h2>

          <input
            type="text"
            placeholder="Search posts..."
            className="w-full md:w-80 px-5 py-3 rounded-xl bg-white/20 text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-yellow-300 shadow-lg backdrop-blur-xl"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Posts */}
        {filteredPosts.length === 0 ? (
          <div className="text-center text-white opacity-70 text-xl mt-20">
            No posts found. Try another search 🔍
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* Reusable dashboard card */
function DashboardCard({ label, value, color }) {
  return (
    <div
      className={`bg-gradient-to-br ${color} p-6 rounded-3xl shadow-2xl text-white text-center transform hover:scale-[1.03] transition`}
    >
      <h3 className="text-lg font-medium opacity-90">{label}</h3>
      <p className="text-4xl font-extrabold mt-2 drop-shadow-lg">{value}</p>
    </div>
  );
}
