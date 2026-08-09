import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaUser,
  FaPenNib,
} from "react-icons/fa";
import { registerUser } from "../services/api";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);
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

    const name = formData.name.trim();
    const email = formData.email.trim();
    const password = formData.password;
    const confirmPassword = formData.confirmPassword;

    /* ================================
       VALIDATION
    ================================= */

    if (!name) {
      toast.error("Please enter your name");
      return;
    }

    if (name.length < 3) {
      toast.error("Name must be at least 3 characters");
      return;
    }

    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email");
      return;
    }

    if (!password) {
      toast.error("Please enter a password");
      return;
    }

    if (password.length < 6) {
      toast.error(
        "Password must be at least 6 characters"
      );
      return;
    }

    if (!confirmPassword) {
      toast.error("Please confirm your password");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    /* ================================
       API REQUEST
    ================================= */

    try {
      setLoading(true);

      const response = await registerUser({
        name,
        email,
        password,
      });

      console.log(
        "Register Response:",
        response.data
      );

      toast.success(
        response.data.message ||
          "Account created successfully!"
      );

      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      setTimeout(() => {
        navigate("/login");
      }, 1000);

    } catch (error) {
      console.error(
        "Registration Error:",
        error
      );

      console.error(
        "Server Response:",
        error.response?.data
      );

      toast.error(
        error.response?.data?.message ||
          "Registration failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      {/* =================================
          LEFT SHOWCASE
      ================================== */}

      <section className="register-showcase">

        <div className="register-decoration register-decoration-one"></div>

        <div className="register-decoration register-decoration-two"></div>

        <div className="register-showcase-content">

          {/* Brand */}

          <div className="register-brand">

            <div className="register-brand-icon">
              <FaPenNib />
            </div>

            <span>BlogSpace</span>

          </div>

          {/* Main text */}

          <div className="register-showcase-text">

            <span className="register-small-heading">
              START WRITING
            </span>

            <h1>
              Your ideas
              <br />
              deserve a story.
            </h1>

            <p>
              Create your account and join a
              community where ideas, experiences
              and stories come together.
            </p>

          </div>

          {/* Features */}

          <div className="register-features">

            <div className="register-feature">

              <span className="feature-number">
                01
              </span>

              <div>
                <strong>
                  Write freely
                </strong>

                <p>
                  Turn your thoughts into
                  meaningful stories.
                </p>
              </div>

            </div>

            <div className="register-feature">

              <span className="feature-number">
                02
              </span>

              <div>
                <strong>
                  Share ideas
                </strong>

                <p>
                  Connect with readers
                  through your words.
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =================================
          REGISTER CONTAINER
      ================================== */}

      <section className="register-container">

        <div className="register-card">

          {/* Mobile Brand */}

          <div className="register-mobile-brand">

            <div className="register-mobile-icon">
              <FaPenNib />
            </div>

            <span>BlogSpace</span>

          </div>

          {/* Header */}

          <div className="register-header">

            <span className="register-eyebrow">
              CREATE ACCOUNT
            </span>

            <h2>
              Join BlogSpace
            </h2>

            <p>
              Create your account and start
              sharing your stories.
            </p>

          </div>

          {/* Form */}

          <form
            className="register-form"
            onSubmit={handleSubmit}
          >

            {/* Name */}

            <div className="register-form-group">

              <label htmlFor="name">
                Full name
              </label>

              <div className="register-input-wrapper">

                <FaUser className="register-input-icon" />

                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={loading}
                  autoComplete="name"
                />

              </div>

            </div>

            {/* Email */}

            <div className="register-form-group">

              <label htmlFor="email">
                Email address
              </label>

              <div className="register-input-wrapper">

                <FaEnvelope className="register-input-icon" />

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

            <div className="register-form-group">

              <label htmlFor="password">
                Password
              </label>

              <div className="register-input-wrapper">

                <FaLock className="register-input-icon" />

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  id="password"
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={loading}
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  className="register-password-toggle"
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

            {/* Confirm Password */}

            <div className="register-form-group">

              <label htmlFor="confirmPassword">
                Confirm password
              </label>

              <div className="register-input-wrapper">

                <FaLock className="register-input-icon" />

                <input
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  disabled={loading}
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(
                      (prev) => !prev
                    )
                  }
                  aria-label={
                    showConfirmPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showConfirmPassword ? (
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
              className="register-submit"
              disabled={loading}
            >

              {loading ? (
                <>
                  <span className="register-loader"></span>
                  Creating account...
                </>
              ) : (
                "Create account"
              )}

            </button>

          </form>

          {/* Login */}

          <div className="register-login">

            <span>
              Already have an account?
            </span>

            <Link to="/login">
              Sign in
            </Link>

          </div>

          {/* Footer */}

          <div className="register-footer">

            <span>
              © 2026 BlogSpace
            </span>

            <span className="register-footer-dot">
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

export default Register;