import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";
import { AuthContext } from "../context/AuthContext";

export default function PostView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [post, setPost] = useState(null);
  const [comment, setComment] = useState("");
  const [showLoginPopup, setShowLoginPopup] = useState(false);

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    const res = await api.get(`/posts/${id}`);
    setPost(res.data);
  };

  // LIKE HANDLER
  const handleLike = async () => {
    try {
      await api.post(`/posts/${id}/like`);
      fetchPost();
    } catch (err) {
      if (err.response?.status === 401) {
        setShowLoginPopup(true);
      } else {
        alert("Something went wrong while liking.");
      }
    }
  };

  // DELETE POST
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;

    try {
      await api.delete(`/posts/${id}`);
      navigate("/");
    } catch (err) {
      alert("Error deleting post.");
    }
  };

  // ADD COMMENT
  const handleComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    try {
      await api.post(`/posts/${id}/comment`, { content: comment });
      setComment("");
      fetchPost();
    } catch (err) {
      if (err.response?.status === 401) {
        setShowLoginPopup(true);
      }
    }
  };

  // ⭐ DELETE COMMENT
  const handleDeleteComment = async (commentId) => {
    if (!window.confirm("Delete this comment?")) return;

    try {
      await api.delete(`/posts/${id}/comment/${commentId}`);
      fetchPost();
    } catch (err) {
      alert("Failed to delete comment.");
    }
  };

  if (!post)
    return (
      <div className="min-h-screen flex items-center justify-center text-xl text-gray-600">
        Loading...
      </div>
    );

  // POPUP UI
  const LoginPopup = ({ onClose }) => (
    <div className="fixed inset-0 flex justify-center items-center z-50 bg-black/40 backdrop-blur-sm">
      <div
        className="bg-gradient-to-br from-white/90 to-white/70 text-gray-900 
        p-8 rounded-3xl shadow-2xl w-[380px] border border-white/50 animate-fadeIn"
      >
        <h2 className="text-2xl font-extrabold text-center mb-2 text-gray-900">
          Login Required
        </h2>

        <p className="text-center text-gray-600 mb-8">
          You must login to like or comment on this post.
        </p>

        <div className="flex flex-col gap-4">
          <a
            href="/login"
            className="py-3 rounded-xl text-white bg-purple-600 
            font-semibold text-center shadow-md transition
            hover:bg-purple-700 hover:shadow-[0_0_12px_rgba(168,85,247,0.8)]
            active:scale-95 flex items-center justify-center gap-2"
          >
            🔒 Login
          </a>

          <a
            href="/register"
            className="py-3 rounded-xl bg-gray-200 border border-gray-300 
            text-gray-800 font-semibold text-center shadow-sm transition
            hover:bg-gray-300 hover:border-gray-400 hover:text-gray-900 
            hover:shadow-[0_0_10px_rgba(168,85,247,0.5)]
            active:scale-95 flex items-center justify-center gap-2"
          >
            🔒 Register
          </a>

          <button
            onClick={onClose}
            className="py-2 text-sm text-gray-500 hover:text-gray-700 mt-2 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 p-6 flex justify-center">

      <div className="max-w-4xl w-full bg-white/10 backdrop-blur-lg p-8 rounded-3xl shadow-2xl border border-white/20 text-white">

        {/* TITLE */}
        <h1 className="text-4xl font-extrabold mb-2 bg-gradient-to-r from-yellow-300 to-white bg-clip-text text-transparent drop-shadow">
          {post.title}
        </h1>

        {/* AUTHOR */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-white text-purple-700 font-bold rounded-full flex items-center justify-center shadow-md">
            {post.author?.name?.charAt(0)?.toUpperCase()}
          </div>
          <div>
            <p className="text-lg font-semibold">{post.author?.name}</p>
            <p className="text-sm opacity-75">
              {new Date(post.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* IMAGE */}
        {post.imageUrl && (
          <img
            src={post.imageUrl}
            alt={post.title}
            className="w-full max-h-[450px] object-cover rounded-2xl shadow-xl mb-6"
          />
        )}

        {/* CONTENT */}
        <div className="bg-white text-gray-800 p-6 rounded-xl shadow-lg mb-6">
          <div
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>

        {/* LIKE + DELETE */}
        <div className="flex items-center gap-4 mb-10">
          <button
            onClick={handleLike}
            className="px-6 py-2 bg-white text-purple-700 rounded-xl font-semibold shadow hover:bg-gray-200 transition"
          >
            ❤️ Like ({post.likes?.length || 0})
          </button>

          {user && post.author?._id === user.id && (
            <button
              onClick={handleDelete}
              className="px-6 py-2 bg-red-600 text-white rounded-xl font-semibold shadow hover:bg-red-700 transition"
            >
              🗑 Delete
            </button>
          )}
        </div>

        {/* LIKED BY LIST */}
        {post.likes?.length > 0 && (
          <div className="mb-10 bg-white/20 backdrop-blur-lg p-4 rounded-xl shadow border border-white/30">
            <p className="text-lg font-semibold mb-2">Liked by:</p>

            <div className="flex flex-wrap gap-3">
              {post.likes.map((u) => (
                <div
                  key={u._id}
                  className="px-3 py-1 bg-white text-purple-700 rounded-full shadow text-sm font-semibold"
                >
                  {u.name}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* COMMENTS */}
        <div>
          <h3 className="text-2xl font-bold mb-4">Comments</h3>

          <div className="space-y-4 mb-6">
            {post.comments?.length > 0 ? (
              post.comments.map((c) => (
                <div
                  key={c._id}
                  className="bg-white/20 backdrop-blur-md p-4 rounded-xl shadow border border-white/30"
                >
                  <div className="flex justify-between items-center">
                    <p className="font-semibold text-yellow-300">
                      {c.user?.name || "Unknown User"}
                    </p>

                    {/* DELETE COMMENT BUTTON */}
                    {user &&
                      (c.user?._id === user.id || user.role === "admin") && (
                        <button
                          onClick={() => handleDeleteComment(c._id)}
                          className="text-red-400 hover:text-red-600 text-sm font-bold"
                        >
                          🗑
                        </button>
                      )}
                  </div>

                  <p className="text-white mt-1">{c.content}</p>

                  <p className="text-xs opacity-80 mt-2">
                    {new Date(c.createdAt).toLocaleString()}
                  </p>
                </div>
              ))
            ) : (
              <p className="opacity-80">No comments yet.</p>
            )}
          </div>

          {/* ADD COMMENT */}
          {user ? (
            <form onSubmit={handleComment}>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full h-28 p-3 rounded-xl bg-white/20 text-white border border-white/30 placeholder-white/70 outline-none focus:ring-2 focus:ring-pink-400"
                placeholder="Write your comment..."
              />
              <button className="mt-3 px-6 py-3 bg-white text-purple-700 font-bold rounded-xl shadow hover:bg-gray-200 transition">
                Add Comment
              </button>
            </form>
          ) : (
            <p className="opacity-80 text-lg">Please login to comment.</p>
          )}
        </div>
      </div>

      {/* POPUP */}
      {showLoginPopup && <LoginPopup onClose={() => setShowLoginPopup(false)} />}
    </div>
  );
}
