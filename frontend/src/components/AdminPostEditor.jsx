// src/components/AdminPostEditor.jsx

import React, { useEffect, useState } from "react";
import api from "../api/api";
import RichTextEditor from "./RichTextEditor";

export default function AdminPostEditor({ postId }) {
  const [post, setPost] = useState(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch post details
  useEffect(() => {
    if (postId) fetchPost();
  }, [postId]);

  const fetchPost = async () => {
    try {
      const res = await api.get(`/posts/${postId}`);
      setPost(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const updatePost = async () => {
    if (!post) return;
    setSaving(true);

    try {
      await api.put(`/posts/${postId}`, {
        title: post.title,
        content: post.content,
        tags: post.tags,
      });

      setSaving(false);
      alert("Post updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Error updating post.");
      setSaving(false);
    }
  };

  if (!postId) {
    return (
      <div className="text-white text-center opacity-70">
        Select a post from the list to edit.
      </div>
    );
  }

  if (loading) {
    return (
      <div className="p-6 text-white text-center text-lg opacity-70">
        Loading post...
      </div>
    );
  }

  return (
    <div className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl border border-white/20 shadow-xl">

      <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-yellow-300 to-white bg-clip-text text-transparent">
        Edit Post
      </h2>

      {/* TITLE */}
      <label className="text-white font-medium text-lg">Title</label>
      <input
        type="text"
        value={post.title}
        onChange={(e) => setPost({ ...post, title: e.target.value })}
        className="w-full p-3 rounded-xl bg-white/20 text-white border border-white/30 mb-6 focus:ring-2 focus:ring-yellow-300 outline-none"
      />

      {/* CONTENT */}
      <div className="bg-off rounded-xl shadow mb-6" style={{ minHeight: "30px" }}>
  <div className="h-[150px] overflow-auto">
    <RichTextEditor
      value={post.content}
      onChange={(value) => setPost({ ...post, content: value })}
    />
  </div>
</div>

      {/* TAGS */}
      <label className="text-white font-medium text-lg">Tags</label>
      <input
        type="text"
        value={post.tags?.join(", ")}
        onChange={(e) =>
          setPost({ ...post, tags: e.target.value.split(",").map((t) => t.trim()) })
        }
        className="w-full p-3 rounded-xl bg-white/20 text-white border border-white/30 mb-6 focus:ring-2 focus:ring-yellow-300 outline-none"
      />

      {/* SAVE BUTTON */}
      <button
        onClick={updatePost}
        disabled={saving}
        className={`w-full py-3 mt-4 text-lg font-semibold rounded-xl shadow-lg transition
          ${
            saving
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-yellow-300 text-black hover:bg-yellow-400"
          }
        `}
      >
        {saving ? "Saving..." : "Save Changes"}
      </button>
    </div>
  );
}
