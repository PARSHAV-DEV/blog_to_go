import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../api/api";
import PostCard from "../components/PostCard";
import Navbar from "../components/Navbar";

export default function ProfilePage() {
  const { user } = useContext(AuthContext);
  const [myPosts, setMyPosts] = useState([]);

  useEffect(() => {
    if (user) {
      loadMyPosts();
    }
  }, [user]);

  const loadMyPosts = async () => {
    const res = await api.get("/posts");
    const mine = res.data.filter((p) => p.author?._id === user.id);
    setMyPosts(mine);
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Please login to view your profile.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="max-w-5xl mx-auto px-6 py-10">

        {/* USER CARD */}
        <div className="bg-white rounded-3xl shadow-xl p-8 flex items-center gap-6 border border-gray-200 mb-10">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-white font-bold flex items-center justify-center text-4xl shadow-lg">
            {user.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2 className="text-3xl font-bold">{user.name}</h2>
            <p className="text-gray-600">{user.email}</p>

            <p className="mt-2 text-sm text-gray-500">
              Role:
              <span className="ml-1 font-semibold uppercase">{user.role}</span>
            </p>
          </div>
        </div>

        {/* USER POSTS */}
        <h3 className="text-2xl font-bold mb-6">My Blog Posts</h3>

        {myPosts.length === 0 ? (
          <p className="text-gray-600 text-lg">You haven’t created any posts yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {myPosts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
