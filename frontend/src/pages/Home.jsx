import { useEffect, useMemo, useState } from "react";
import {
  FaSearch,
  FaPenNib,
  FaPlus,
  FaTimes,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import BlogCard from "../components/BlogCard";
import { getBlogs } from "../services/api";

import "./Home.css";

function Home() {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  // =========================================
  // FETCH BLOGS
  // =========================================

  const fetchBlogs = async () => {
    try {
      setLoading(true);

      const response = await getBlogs();

      const data =
        response.data?.blogs ||
        response.data ||
        [];

      setBlogs(
        Array.isArray(data)
          ? data
          : []
      );
    } catch (error) {
      console.error(
        "Fetch Blogs Error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to load blogs"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // =========================================
  // SEARCH
  // =========================================

  const filteredBlogs = useMemo(() => {
    const query = search
      .trim()
      .toLowerCase();

    if (!query) {
      return blogs;
    }

    return blogs.filter((blog) => {
      const title =
        blog.title?.toLowerCase() || "";

      const content =
        blog.content?.toLowerCase() || "";

      const author =
        blog.author?.name?.toLowerCase() ||
        blog.user?.name?.toLowerCase() ||
        "";

      return (
        title.includes(query) ||
        content.includes(query) ||
        author.includes(query)
      );
    });
  }, [blogs, search]);

  // =========================================
  // DELETE FROM UI
  // =========================================

  const handleDelete = (deletedId) => {
    setBlogs((prevBlogs) =>
      prevBlogs.filter(
        (blog) =>
          String(blog._id || blog.id) !==
          String(deletedId)
      )
    );
  };

  // =========================================
  // CLEAR SEARCH
  // =========================================

  const clearSearch = () => {
    setSearch("");
  };

  // =========================================
  // LOADING
  // =========================================

  if (loading) {
    return (
      <main className="home-page">

        <div className="home-loading">

          <div className="home-spinner"></div>

          <p>
            Loading stories...
          </p>

        </div>

      </main>
    );
  }

  // =========================================
  // PAGE
  // =========================================

  return (
    <main className="home-page">

      {/* =====================================
          HERO
      ====================================== */}

      <section className="home-hero">

        <div className="hero-icon">
          <FaPenNib />
        </div>

        <span className="hero-eyebrow">
          THE JOURNAL
        </span>

        <h1>
          Welcome to Our Blog
        </h1>

        <p>
          Discover interesting stories,
          ideas and knowledge from our
          community.
        </p>

        {token && (
          <Link
            to="/create-blog"
            className="hero-create-btn"
          >
            <FaPlus />
            Create a Blog
          </Link>
        )}

      </section>


      {/* =====================================
          BLOG SECTION
      ====================================== */}

      <section className="blogs-section">

        <div className="blogs-heading">

          <div>
            <span className="section-eyebrow">
              EXPLORE
            </span>

            <h2>
              Latest Blogs
            </h2>

            <p>
              Explore our latest posts
            </p>
          </div>

          <span className="blog-count">
            {filteredBlogs.length}{" "}
            {filteredBlogs.length === 1
              ? "story"
              : "stories"}
          </span>

        </div>


        {/* ===================================
            SEARCH BAR
        ==================================== */}

        <div className="blog-search-wrapper">

          <div className="blog-search">

            <FaSearch className="search-icon" />

            <input
              type="text"
              placeholder="Search blogs, stories or authors..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

            {search && (
              <button
                type="button"
                className="clear-search"
                onClick={clearSearch}
                aria-label="Clear search"
              >
                <FaTimes />
              </button>
            )}

          </div>

        </div>


        {/* ===================================
            SEARCH RESULT TEXT
        ==================================== */}

        {search && (
          <div className="search-result-text">

            Showing results for{" "}

            <strong>
              "{search}"
            </strong>

          </div>
        )}


        {/* ===================================
            BLOG LIST
        ==================================== */}

        {filteredBlogs.length > 0 ? (

          <div className="blogs-grid">

            {filteredBlogs.map((blog) => (

              <BlogCard
                key={
                  blog._id || blog.id
                }
                blog={blog}
                onDelete={handleDelete}
              />

            ))}

          </div>

        ) : (

          <div className="empty-blogs">

            <div className="empty-icon">
              <FaSearch />
            </div>

            <h3>
              No stories found
            </h3>

            <p>
              {search
                ? `We couldn't find any blogs matching "${search}".`
                : "There are no blogs yet. Be the first to share your story!"}
            </p>

            {search ? (

              <button
                type="button"
                className="clear-search-btn"
                onClick={clearSearch}
              >
                Clear Search
              </button>

            ) : token ? (

              <Link
                to="/create-blog"
                className="empty-create-btn"
              >
                <FaPlus />
                Create First Blog
              </Link>

            ) : null}

          </div>

        )}

      </section>

    </main>
  );
}

export default Home;