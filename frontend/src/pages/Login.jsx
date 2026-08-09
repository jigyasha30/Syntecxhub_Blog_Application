import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaPenNib,
} from "react-icons/fa";
import { loginUser } from "../services/api";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = formData.email.trim();
    const password = formData.password;

    // Email validation
    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email");
      return;
    }

    // Password validation
    if (!password) {
      toast.error("Please enter your password");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const response = await loginUser({
        email,
        password,
      });

      console.log("Login Response:", response.data);

      const { token, user } = response.data;

      if (!token) {
        toast.error("Login failed. Token not received.");
        return;
      }

      // Store JWT
      localStorage.setItem("token", token);

      // Store user
      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      toast.success(
        response.data.message || "Login successful!"
      );

      setFormData({
        email: "",
        password: "",
      });

      setTimeout(() => {
        navigate("/");
        window.location.reload();
      }, 800);

    } catch (error) {
      console.error("Login Error:", error);

      console.error(
        "Server Response:",
        error.response?.data
      );

      toast.error(
        error.response?.data?.message ||
          "Invalid email or password"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      {/* ================================
          LEFT AESTHETIC SECTION
      ================================= */}

      <section className="login-showcase">

        <div className="showcase-decoration decoration-one"></div>
        <div className="showcase-decoration decoration-two"></div>

        <div className="showcase-content">

          <div className="brand-mark">
            <div className="brand-icon">
              <FaPenNib />
            </div>

            <span>BlogSpace</span>
          </div>

          <div className="showcase-text">

            <span className="small-heading">
              WELCOME BACK
            </span>

            <h1>
              Ideas become
              <br />
              stories here.
            </h1>

            <p>
              Come back to your space, discover
              thoughtful stories and share ideas
              that matter.
            </p>

          </div>

          <div className="showcase-quote">

            <div className="quote-line"></div>

            <p>
              "Every story has the power
              to inspire someone."
            </p>

          </div>

        </div>

      </section>

      {/* ================================
          RIGHT LOGIN SECTION
      ================================= */}

      <section className="login-container">

        <div className="login-card">

          {/* Mobile Logo */}

          <div className="mobile-brand">

            <div className="mobile-brand-icon">
              <FaPenNib />
            </div>

            <span>BlogSpace</span>

          </div>

          {/* Header */}

          <div className="login-header">

            <span className="login-eyebrow">
              ACCOUNT
            </span>

            <h2>
              Welcome back
            </h2>

            <p>
              Sign in to continue to your
              BlogSpace account.
            </p>

          </div>

          {/* Form */}

          <form
            className="login-form"
            onSubmit={handleSubmit}
          >

            {/* Email */}

            <div className="login-form-group">

              <label htmlFor="email">
                Email address
              </label>

              <div className="login-input-wrapper">

                <FaEnvelope className="login-input-icon" />

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                  autoComplete="email"
                />

              </div>

            </div>

            {/* Password */}

            <div className="login-form-group">

              <div className="password-heading">

                <label htmlFor="password">
                  Password
                </label>

                <button
                  type="button"
                  className="forgot-password"
                  onClick={() =>
                    toast.info(
                      "Password reset can be added later."
                    )
                  }
                >
                  Forgot password?
                </button>

              </div>

              <div className="login-input-wrapper">

                <FaLock className="login-input-icon" />

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={loading}
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(
                      (prev) => !prev
                    )
                  }
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>

              </div>

            </div>

            {/* Submit */}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >

              {loading ? (
                <>
                  <span className="login-loader"></span>
                  Signing in...
                </>
              ) : (
                "Sign in"
              )}

            </button>

          </form>

          {/* Register */}

          <div className="login-register">

            <span>
              New to BlogSpace?
            </span>

            <Link to="/register">
              Create an account
            </Link>

          </div>

          {/* Footer */}

          <div className="login-footer">

            <span>
              © 2026 BlogSpace
            </span>

            <span className="footer-dot">
              •
            </span>

            <span>
              Stories worth sharing
            </span>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Login;