import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaPenNib,
  FaPaperPlane,
} from "react-icons/fa";
import { toast } from "react-toastify";

import { createBlog } from "../services/api";

import "./CreateBlog.css";

function CreateBlog() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });

  const [saving, setSaving] = useState(false);

  // =========================================
  // INPUT CHANGE
  // =========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================================
  // CREATE BLOG
  // =========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    const title = formData.title.trim();
    const content = formData.content.trim();

    // Title validation

    if (!title) {
      toast.error("Please enter a blog title");
      return;
    }

    if (title.length < 5) {
      toast.error(
        "Title must be at least 5 characters"
      );
      return;
    }

    // Content validation

    if (!content) {
      toast.error(
        "Please enter blog content"
      );
      return;
    }

    if (content.length < 20) {
      toast.error(
        "Content must be at least 20 characters"
      );
      return;
    }

    // Token check

    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }

    try {
      setSaving(true);

      const response = await createBlog({
        title,
        content,
      });

      console.log(
        "Create Blog Response:",
        response.data
      );

      toast.success(
        response.data?.message ||
          "Blog created successfully!"
      );

      setFormData({
        title: "",
        content: "",
      });

      setTimeout(() => {
        navigate("/");
      }, 800);
    } catch (error) {
      console.error(
        "Create Blog Error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to create blog"
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="create-blog-page">

      <div className="create-blog-container">

        {/* =====================================
            BACK BUTTON
        ====================================== */}

        <Link
          to="/"
          className="create-back-link"
        >
          <FaArrowLeft />
          Back to Home
        </Link>

        {/* =====================================
            HEADER
        ====================================== */}

        <div className="create-blog-header">

          <div className="create-icon">
            <FaPenNib />
          </div>

          <div>

            <span className="create-eyebrow">
              SHARE YOUR IDEAS
            </span>

            <h1>
              Create a new blog
            </h1>

            <p>
              Write something interesting,
              useful and worth sharing.
            </p>

          </div>

        </div>

        {/* =====================================
            FORM
        ====================================== */}

        <form
          className="create-blog-form"
          onSubmit={handleSubmit}
        >

          {/* TITLE */}

          <div className="create-form-group">

            <label htmlFor="title">
              Blog Title
            </label>

            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter your blog title..."
              maxLength={120}
              disabled={saving}
            />

            <span className="create-character-count">
              {formData.title.length}/120
            </span>

          </div>

          {/* CONTENT */}

          <div className="create-form-group">

            <label htmlFor="content">
              Your Story
            </label>

            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Write your story here..."
              rows="12"
              disabled={saving}
            />

            <div className="create-content-hint">
              Keep your story clear, useful
              and engaging.
            </div>

          </div>

          {/* ACTIONS */}

          <div className="create-form-actions">

            <Link
              to="/"
              className="create-cancel-btn"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="create-submit-btn"
              disabled={saving}
            >

              {saving ? (
                <>
                  <span className="create-button-spinner"></span>
                  Publishing...
                </>
              ) : (
                <>
                  <FaPaperPlane />
                  Publish Blog
                </>
              )}

            </button>

          </div>

        </form>

      </div>

    </main>
  );
}

export default CreateBlog;