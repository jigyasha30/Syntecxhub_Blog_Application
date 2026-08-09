import { Link } from "react-router-dom";
import {
  FaEdit,
  FaTrash,
  FaCalendarAlt,
} from "react-icons/fa";
import { toast } from "react-toastify";

import { deleteBlog } from "../services/api";

import "./BlogCard.css";

function BlogCard({ blog, onDelete }) {
  const token = localStorage.getItem("token");

  const loggedInUser = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  // =========================================
  // CURRENT USER ID
  // =========================================

  const currentUserId =
    loggedInUser?._id ||
    loggedInUser?.id ||
    loggedInUser?.userId;

  // =========================================
  // BLOG AUTHOR ID
  // =========================================

  const blogAuthorId =
    blog.author?._id ||
    blog.author?.id ||
    blog.author?.userId ||
    blog.user?._id ||
    blog.user?.id ||
    blog.user?.userId ||
    blog.userId;

  // =========================================
  // OWNER CHECK
  // =========================================

  const isOwner =
    Boolean(token) &&
    Boolean(currentUserId) &&
    Boolean(blogAuthorId) &&
    String(currentUserId) === String(blogAuthorId);

  // =========================================
  // DELETE BLOG
  // =========================================

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteBlog(blog._id || blog.id);

      toast.success("Blog deleted successfully!");

      if (onDelete) {
        onDelete(blog._id || blog.id);
      }
    } catch (error) {
      console.error("Delete Blog Error:", error);

      toast.error(
        error.response?.data?.message ||
          "Unable to delete blog"
      );
    }
  };

  // =========================================
  // DATE
  // =========================================

  const getDate = () => {
    const date =
      blog.createdAt ||
      blog.updatedAt;

    if (!date) {
      return "Recently";
    }

    return new Date(date).toLocaleDateString(
      "en-GB",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  // =========================================
  // AUTHOR
  // =========================================

  const authorName =
    blog.author?.name ||
    blog.user?.name ||
    blog.userName ||
    "Anonymous";

  // =========================================
  // PAGE
  // =========================================

  return (
    <article className="blog-card">

      {/* =====================================
          TOP
      ====================================== */}

      <div className="blog-card-top">

        <span className="blog-category">
          BLOG
        </span>

        <div className="blog-date">
          <FaCalendarAlt />
          {getDate()}
        </div>

      </div>

      {/* =====================================
          CONTENT
      ====================================== */}

      <div className="blog-card-content">

        <h2>
          {blog.title}
        </h2>

        <p>
          {blog.content}
        </p>

        {/* READ MORE */}

        <Link
          to={`/blog/${blog._id || blog.id}`}
          className="read-more-btn"
          style={{
            color: "#5f7868",
          }}
        >
          Read More →
        </Link>

      </div>

      {/* =====================================
          FOOTER
      ====================================== */}

      <div className="blog-card-footer">

        {/* AUTHOR */}

        <div className="blog-author">

          <div className="author-avatar">
            {authorName
              .charAt(0)
              .toUpperCase()}
          </div>

          <div className="author-info">

            <span className="written-by">
              Written by
            </span>

            <span className="author-name">
              {authorName}
            </span>

          </div>

        </div>

        {/* ACTIONS */}

        {isOwner && (
          <div className="blog-actions">

            {/* EDIT */}

            <Link
              to={`/edit-blog/${blog._id || blog.id}`}
              className="edit-blog-btn"
            >
              <FaEdit />
              Edit
            </Link>

            {/* DELETE */}

            <button
              type="button"
              className="delete-blog-btn"
              onClick={handleDelete}
            >
              <FaTrash />
              Delete
            </button>

          </div>
        )}

      </div>

    </article>
  );
}

export default BlogCard;