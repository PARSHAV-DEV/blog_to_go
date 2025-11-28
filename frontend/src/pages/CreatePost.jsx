import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import RichTextEditor from "../components/RichTextEditor";

export default function CreatePost() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-700">
        <h2 className="text-3xl text-white font-bold">
          Please login to create a post.
        </h2>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const tagsArray = tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    try {
      const res = await api.post("/posts", {
        title,
        content,
        tags: tagsArray,
      });
      setSuccess("Post created successfully!");

      setTimeout(() => navigate(`/post/${res.data._id}`), 800);
    } catch {
      setError("Unable to create post. Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 p-6 flex justify-center items-start">

      {/* GLASS CARD */}
      <div className="w-full max-w-3xl bg-white/10 backdrop-blur-xl shadow-2xl rounded-3xl p-8 border border-white/20">

        <h2 className="text-4xl font-bold text-white text-center mb-8 drop-shadow-lg">
          Create New Blog
        </h2>

        {/* ERROR / SUCCESS MESSAGES */}
        {error && (
          <p className="text-red-300 bg-red-900/30 p-3 rounded-md mb-4 text-center">
            {error}
          </p>
        )}
        {success && (
          <p className="text-green-200 bg-green-900/30 p-3 rounded-md mb-4 text-center">
            {success}
          </p>
        )}

        {/* FORM */}
        <form onSubmit={handleSubmit}>

          {/* TITLE */}
          <label className="text-white font-medium block mb-2 text-lg">
            Blog Title
          </label>
          <input
            type="text"
            className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-white/70 border border-white/30 mb-6 focus:ring-2 focus:ring-pink-400 outline-none"
            placeholder="Enter your amazing title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          {/* CONTENT (RICH TEXT) */}
          <label className="text-white font-medium block mb-2 text-lg">
            Blog Content
          </label>
          <div className="bg-white rounded-xl shadow mb-6">
            <RichTextEditor value={content} onChange={setContent} />
          </div>

          {/* TAGS */}
          <label className="text-white font-medium block mb-2 text-lg">
            Tags (comma separated)
          </label>
          <input
            type="text"
            className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-white/70 border border-white/30 mb-6 focus:ring-2 focus:ring-blue-400 outline-none"
            placeholder="e.g. technology, tours, lifestyle"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />

          {/* BUTTON */}
          <button
            className="w-full py-3 mt-4 text-lg font-semibold bg-white text-purple-700 rounded-xl shadow-lg hover:bg-gray-200 transition"
          >
            Publish Blog 🚀
          </button>
        </form>
      </div>
    </div>
  );
}
