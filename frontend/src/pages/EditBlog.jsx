import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaPenNib,
  FaSave,
} from "react-icons/fa";
import { toast } from "react-toastify";

import {
  getBlogById,
  updateBlog,
} from "../services/api";

import "./EditBlog.css";

function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // =========================================
  // GET BLOG
  // =========================================

  useEffect(() => {
    const fetchBlog = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        toast.error("Please login first");
        navigate("/login");
        return;
      }

      try {
        setLoading(true);

        const response = await getBlogById(id);

        const blog =
          response.data?.blog ||
          response.data;

        setFormData({
          title: blog.title || "",
          content: blog.content || "",
        });
      } catch (error) {
        console.error(
          "Fetch Blog Error:",
          error
        );

        toast.error(
          error.response?.data?.message ||
            "Unable to load blog"
        );

        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id, navigate]);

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
  // UPDATE BLOG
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

      const response = await updateBlog(id, {
        title,
        content,
      });

      console.log(
        "Update Blog Response:",
        response.data
      );

      toast.success(
        response.data?.message ||
          "Blog updated successfully!"
      );

      setTimeout(() => {
        navigate("/");
      }, 800);
    } catch (error) {
      console.error(
        "Update Blog Error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to update blog"
      );
    } finally {
      setSaving(false);
    }
  };

  // =========================================
  // LOADING
  // =========================================

  if (loading) {
    return (
      <main className="edit-blog-page">

        <div className="edit-loading">

          <div className="edit-loading-spinner"></div>

          <p>
            Loading your story...
          </p>

        </div>

      </main>
    );
  }

  // =========================================
  // PAGE
  // =========================================

  return (
    <main className="edit-blog-page">

      <div className="edit-blog-container">

        {/* Back */}

        <Link
          to="/"
          className="edit-back-link"
        >
          <FaArrowLeft />
          Back to Home
        </Link>

        {/* Header */}

        <div className="edit-blog-header">

          <div className="edit-icon">
            <FaPenNib />
          </div>

          <div>

            <span className="edit-eyebrow">
              UPDATE YOUR STORY
            </span>

            <h1>
              Edit your blog
            </h1>

            <p>
              Make changes to your story and
              keep your ideas up to date.
            </p>

          </div>

        </div>

        {/* Form */}

        <form
          className="edit-blog-form"
          onSubmit={handleSubmit}
        >

          {/* Title */}

          <div className="edit-form-group">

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

            <span className="edit-character-count">
              {formData.title.length}/120
            </span>

          </div>

          {/* Content */}

          <div className="edit-form-group">

            <label htmlFor="content">
              Your Story
            </label>

            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Write your story..."
              rows="12"
              disabled={saving}
            />

            <div className="edit-content-hint">
              Keep your story clear, useful and
              engaging.
            </div>

          </div>

          {/* Actions */}

          <div className="edit-form-actions">

            <Link
              to="/"
              className="edit-cancel-btn"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="edit-save-btn"
              disabled={saving}
            >

              {saving ? (
                <>
                  <span className="edit-button-spinner"></span>
                  Saving...
                </>
              ) : (
                <>
                  <FaSave />
                  Save Changes
                </>
              )}

            </button>

          </div>

        </form>

      </div>

    </main>
  );
}

export default EditBlog;