import React, { useEffect, useState, useContext } from "react";
import api from "../api/api";
import { AuthContext } from "../context/AuthContext";
import AdminCharts from "../components/AdminCharts";
import AdminTimeline from "../components/AdminTimeline";
import AdminThemeSwitcher from "../components/AdminThemeSwitcher";
import AdminPostEditor from "../components/AdminPostEditor";

// Theme choices for background
const THEMES = {
  aurora: {
    id: "aurora",
    label: "Aurora (Blue / Purple)",
    bg: "bg-gradient-to-br from-blue-700 via-purple-700 to-pink-700",
  },
  emerald: {
    id: "emerald",
    label: "Emerald (Green / Teal)",
    bg: "bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500",
  },
  sunset: {
    id: "sunset",
    label: "Sunset (Orange / Pink)",
    bg: "bg-gradient-to-br from-orange-500 via-pink-500 to-red-500",
  },
  neon: {
    id: "neon",
    label: "Neon (Dark / Purple)",
    bg: "bg-gradient-to-br from-slate-900 via-purple-900 to-black",
  },
};

export default function AdminDashboard() {
  const { user } = useContext(AuthContext);

  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [activity, setActivity] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedPostId, setSelectedPostId] = useState(null);

  const [theme, setTheme] = useState(
    () => localStorage.getItem("adminTheme") || "aurora"
  );

  // ===========================
  // FETCH DATA
  // ===========================
  useEffect(() => {
    if (user?.role === "admin") {
      fetchUsers();
      fetchPosts();
      fetchActivity();
    }
  }, [user]);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/admin/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Fetch users error:", err);
    }
  };

  const fetchPosts = async () => {
    try {
      const res = await api.get("/admin/posts");
      setPosts(res.data);
    } catch (err) {
      console.error("Fetch posts error:", err);
    }
  };

  const fetchActivity = async () => {
    try {
      const res = await api.get("/admin/activity");
      setActivity(res.data);
    } catch (err) {
      console.error("Fetch activity error:", err);
    }
  };

  // Persist theme
  useEffect(() => {
    localStorage.setItem("adminTheme", theme);
  }, [theme]);

  // ===========================
  // ADMIN ACTIONS (WORKING)
  // ===========================
  const banUser = async (id) => {
    try {
      await api.put(`/admin/ban/${id}`);
      fetchUsers();
    } catch (err) {
      console.error("Ban user error:", err);
    }
  };

  const unbanUser = async (id) => {
    try {
      await api.put(`/admin/unban/${id}`);
      fetchUsers();
    } catch (err) {
      console.error("Unban user error:", err);
    }
  };

  const promoteUser = async (id) => {
    try {
      await api.put(`/admin/promote/${id}`);
      fetchUsers();
    } catch (err) {
      console.error("Promote user error:", err);
    }
  };

  const demoteUser = async (id) => {
    try {
      await api.put(`/admin/demote/${id}`);
      fetchUsers();
    } catch (err) {
      console.error("Demote user error:", err);
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      await api.delete(`/admin/users/${id}`);
      fetchUsers();
    } catch (err) {
      console.error("Delete user error:", err);
    }
  };

  const deletePost = async (id) => {
    if (!window.confirm("Delete this post?")) return;
    try {
      await api.delete(`/admin/posts/${id}`);
      fetchPosts();
    } catch (err) {
      console.error("Delete post error:", err);
    }
  };

  const handleEditPostClick = (postId) => {
    setSelectedPostId(postId);
    setActiveTab("edit");
  };

  // ============================================
  // ACCESS PROTECTION
  // ============================================
  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl text-red-600">
        ❌ Access Denied – Admin Only
      </div>
    );
  }

  // ===========================
  // METRICS
  // ===========================
  const totalLikes = posts.reduce((sum, p) => sum + (p.likes?.length || 0), 0);
  const totalComments = posts.reduce(
    (sum, p) => sum + (p.comments?.length || 0),
    0
  );

  const themeConfig = THEMES[theme] || THEMES.aurora;

  return (
    <div className={`min-h-screen ${themeConfig.bg} p-6 md:p-10`}>
      <div className="max-w-7xl mx-auto bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 md:p-10 shadow-2xl text-white">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-yellow-300 to-white bg-clip-text text-transparent drop-shadow-lg">
              Admin Dashboard
            </h1>
            <p className="mt-2 opacity-80">
              Control panel for <span className="font-semibold">Blog To Go</span>
            </p>
          </div>

          <div className="px-4 py-3 bg-white/20 rounded-2xl border border-white/30 backdrop-blur-md shadow-md text-sm">
            <p>
              Logged in as <span className="font-bold">{user.name}</span>
            </p>
            <p className="mt-1 text-xs bg-white/10 px-3 py-1 rounded-full inline-block">
              ROLE: {user.role.toUpperCase()}
            </p>
          </div>
        </div>

        {/* TABS */}
        <div className="flex flex-wrap gap-6 mb-10 border-b border-white/20 pb-3 text-base md:text-lg">
          {["overview", "users", "posts", "charts", "timeline", "theme", "edit"].map(
            (tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`capitalize transition-all ${
                  activeTab === tab
                    ? "border-b-4 border-yellow-300 pb-1 font-semibold text-white"
                    : "opacity-60 hover:opacity-100"
                }`}
              >
                {tab}
              </button>
            )
          )}
        </div>

        {/* ===========================
            OVERVIEW TAB
        ============================ */}
        {activeTab === "overview" && (
          <div className="grid md:grid-cols-4 gap-6">
            <StatCard label="Users" value={users.length} />
            <StatCard label="Posts" value={posts.length} />
            <StatCard label="Likes" value={totalLikes} />
            <StatCard label="Comments" value={totalComments} />
          </div>
        )}

        {/* ===========================
            USERS TAB
        ============================ */}
        {activeTab === "users" && (
          <div className="mt-8">
            <h2 className="text-3xl font-bold mb-6">Manage Users</h2>

            <div className="overflow-x-auto rounded-2xl shadow-xl border border-white/20 backdrop-blur-xl">
              <table className="min-w-full bg-white/10 text-white rounded-xl">
                <thead>
                  <tr className="bg-white/20 text-sm md:text-base">
                    <th className="p-4 text-left">Name</th>
                    <th className="p-4 text-left">Email</th>
                    <th className="p-4 text-left">Role</th>
                    <th className="p-4 text-left">Status</th>
                    <th className="p-4 text-left">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((u) => (
                    <tr
                      key={u._id}
                      className="border-b border-white/10 hover:bg-white/10 transition"
                    >
                      <td className="p-4">{u.name}</td>
                      <td className="p-4">{u.email}</td>
                      <td className="p-4 uppercase">{u.role}</td>

                      <td className="p-4">
                        {u.isBanned ? (
                          <span className="px-3 py-1 bg-red-600 rounded-xl text-xs">
                            BANNED
                          </span>
                        ) : (
                          <span className="px-3 py-1 bg-green-500 rounded-xl text-xs">
                            ACTIVE
                          </span>
                        )}
                      </td>

                      <td className="p-4 flex flex-wrap gap-2">
                        {/* BAN / UNBAN */}
                        {u.isBanned ? (
                          <button
                            onClick={() => unbanUser(u._id)}
                            className="px-3 py-1 bg-green-600 rounded-lg text-xs hover:bg-green-700"
                          >
                            Unban
                          </button>
                        ) : (
                          <button
                            onClick={() => banUser(u._id)}
                            className="px-3 py-1 bg-orange-500 rounded-lg text-xs hover:bg-orange-600"
                          >
                            Ban
                          </button>
                        )}

                        {/* PROMOTE / DEMOTE */}
                        {u.role === "user" ? (
                          <button
                            onClick={() => promoteUser(u._id)}
                            className="px-3 py-1 bg-yellow-400 rounded-lg text-xs hover:bg-yellow-500"
                          >
                            Promote
                          </button>
                        ) : (
                          <button
                            onClick={() => demoteUser(u._id)}
                            className="px-3 py-1 bg-blue-500 rounded-lg text-xs hover:bg-blue-600"
                          >
                            Demote
                          </button>
                        )}

                        {/* DELETE */}
                        <button
                          onClick={() => deleteUser(u._id)}
                          className="px-3 py-1 bg-red-600 rounded-lg text-xs hover:bg-red-700"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}

                  {!users.length && (
                    <tr>
                      <td
                        colSpan="5"
                        className="p-4 text-center opacity-80 text-sm"
                      >
                        No users found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ===========================
            POSTS TAB
        ============================ */}
        {activeTab === "posts" && (
          <div className="mt-8">
            <h2 className="text-3xl font-bold mb-6">Manage Posts</h2>

            <div className="overflow-x-auto rounded-2xl shadow-xl border border-white/20 backdrop-blur-xl">
              <table className="min-w-full bg-white/10 text-white rounded-xl">
                <thead>
                  <tr className="bg-white/20 text-sm md:text-base">
                    <th className="p-4 text-left">Title</th>
                    <th className="p-4 text-left">Author</th>
                    <th className="p-4 text-left">Likes</th>
                    <th className="p-4 text-left">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {posts.map((p) => (
                    <tr
                      key={p._id}
                      className="border-b border-white/10 hover:bg-white/10 transition"
                    >
                      <td className="p-4">{p.title}</td>
                      <td className="p-4">{p.author?.name}</td>
                      <td className="p-4">{p.likes?.length || 0}</td>

                      <td className="p-4 flex flex-wrap gap-2">
                        <button
                          onClick={() => handleEditPostClick(p._id)}
                          className="px-3 py-1 bg-blue-500 rounded-lg text-xs hover:bg-blue-600"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deletePost(p._id)}
                          className="px-3 py-1 bg-red-600 rounded-lg text-xs hover:bg-red-700"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}

                  {!posts.length && (
                    <tr>
                      <td
                        colSpan="4"
                        className="p-4 text-center opacity-80 text-sm"
                      >
                        No posts found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ===========================
            CHARTS TAB
        ============================ */}
        {activeTab === "charts" && (
          <div className="mt-6">
            <AdminCharts users={users} posts={posts} />
          </div>
        )}

        {/* ===========================
            TIMELINE TAB
        ============================ */}
        {activeTab === "timeline" && (
          <div className="mt-6">
            <AdminTimeline activity={activity} />
          </div>
        )}

        {/* ===========================
            THEME TAB
        ============================ */}
        {activeTab === "theme" && (
          <div className="mt-6">
            <AdminThemeSwitcher
              theme={theme}
              setTheme={setTheme}
              themes={THEMES}
            />
          </div>
        )}

        {/* ===========================
            EDIT POST TAB
        ============================ */}
        {activeTab === "edit" && (
          <div className="mt-6">
            <AdminPostEditor postId={selectedPostId} />
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="bg-white/15 p-8 rounded-2xl shadow-xl border border-white/20 text-center hover:bg-white/20 transition">
      <h3 className="text-sm uppercase tracking-wide opacity-90">{label}</h3>
      <p className="text-4xl md:text-5xl font-extrabold mt-2 drop-shadow-lg">
        {value}
      </p>
    </div>
  );
}
