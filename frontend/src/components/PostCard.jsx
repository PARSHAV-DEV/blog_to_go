import React from "react";
import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-200 overflow-hidden hover:-translate-y-1">

      {/* IMAGE */}
      {post.imageUrl && (
        <img
          src={post.imageUrl}
          alt={post.title}
          className="w-full h-48 object-cover"
        />
      )}

      <div className="p-6">

        {/* TITLE */}
        <h3 className="text-2xl font-bold mb-3">
          <Link
            to={`/post/${post._id}`}
            className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover:opacity-80 transition"
          >
            {post.title}
          </Link>
        </h3>

        {/* AUTHOR + DATE */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
            {post?.author?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <div>
            <p className="font-semibold text-gray-800">
              {post?.author?.name || "Unknown Author"}
            </p>
            <p className="text-gray-500 text-sm">
              {new Date(post.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* CONTENT PREVIEW */}
        <div
          className="text-gray-700 leading-relaxed mb-4"
          dangerouslySetInnerHTML={{
            __html:
              post.content.length > 150
                ? post.content.slice(0, 150) + "..."
                : post.content,
          }}
        />

        {/* TAGS */}
        {post.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 text-sm bg-gray-100 border rounded-full text-gray-600"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* STATS + READ MORE */}
        <div className="flex justify-between items-center pt-3 border-t border-gray-200">

          <div className="flex items-center gap-2 text-red-500 font-medium">
            ❤️ {post.likes?.length || 0}
          </div>

          <div className="flex items-center gap-2 text-blue-500 font-medium">
            💬 {post.comments?.length || 0}
          </div>

          <Link
            to={`/post/${post._id}`}
            className="text-blue-600 font-semibold hover:underline"
          >
            Read More →
          </Link>
        </div>
      </div>
    </div>
  );
}
