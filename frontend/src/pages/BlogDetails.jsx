import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaCalendarAlt,
} from "react-icons/fa";
import { toast } from "react-toastify";

import { getBlogById } from "../services/api";

import "./BlogDetails.css";

function BlogDetails() {
  const { id } = useParams();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await getBlogById(id);

        setBlog(response.data);
      } catch (error) {
        console.error("Get Blog Error:", error);

        toast.error(
          error.response?.data?.message ||
            "Unable to load blog"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  const getDate = () => {
    const date =
      blog?.createdAt ||
      blog?.updatedAt;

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

  const authorName =
    blog?.author?.name ||
    blog?.user?.name ||
    blog?.userName ||
    "Anonymous";

  if (loading) {
    return (
      <div className="blog-details-loading">
        <div className="loading-spinner"></div>
        <p>Loading blog...</p>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="blog-not-found">
        <h2>Blog not found</h2>

        <Link to="/">
          <FaArrowLeft />
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="blog-details-page">

      <div className="blog-details-container">

        <Link
          to="/"
          className="back-home-btn"
        >
          <FaArrowLeft />
          Back to Home
        </Link>

        <article className="blog-details-card">

          <div className="blog-details-top">

            <span className="blog-details-category">
              BLOG
            </span>

            <div className="blog-details-date">
              <FaCalendarAlt />
              {getDate()}
            </div>

          </div>

          <h1>
            {blog.title}
          </h1>

          <div className="blog-details-author">

            <div className="details-author-avatar">
              {authorName
                .charAt(0)
                .toUpperCase()}
            </div>

            <div className="details-author-info">

              <span>
                Written by
              </span>

              <strong>
                {authorName}
              </strong>

            </div>

          </div>

          <div className="blog-details-content">
            {blog.content}
          </div>

        </article>

      </div>

    </div>
  );
}

export default BlogDetails;