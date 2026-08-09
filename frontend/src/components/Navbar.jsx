import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  FaPenNib,
  FaHome,
  FaPlus,
  FaSignInAlt,
  FaUserPlus,
  FaSignOutAlt,
} from "react-icons/fa";

import { toast } from "react-toastify";

import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const token = localStorage.getItem("token");

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const userName = user?.name || "User";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    toast.success("Logged out successfully!");

    navigate("/login");
  };

  const isActive = (path) => {
    return location.pathname === path
      ? "nav-link active"
      : "nav-link";
  };

  return (
    <nav className="navbar">

      {/* =====================================
          LOGO
      ====================================== */}

      <Link
        to="/"
        className="navbar-logo"
      >
        <div className="logo-icon">
          <FaPenNib />
        </div>

        <div className="logo-text">
          <span className="logo-title">
            The Journal
          </span>

          <span className="logo-subtitle">
            Stories & Ideas
          </span>
        </div>
      </Link>


      {/* =====================================
          NAVIGATION
      ====================================== */}

      <div className="navbar-links">

        <Link
          to="/"
          className={isActive("/")}
        >
          <FaHome />
          <span>Home</span>
        </Link>


        {token && (
          <Link
            to="/create-blog"
            className={
              location.pathname === "/create-blog"
                ? "nav-link active"
                : "nav-link"
            }
          >
            <FaPlus />
            <span>Create</span>
          </Link>
        )}

      </div>


      {/* =====================================
          RIGHT SIDE
      ====================================== */}

      <div className="navbar-right">

        {token ? (
          <>
            {/* User */}

            <div className="navbar-user">

              <div className="user-avatar">
                {userName
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div className="user-details">

                <span className="user-greeting">
                  Welcome back
                </span>

                <span className="user-name">
                  {userName}
                </span>

              </div>

            </div>


            {/* Logout */}

            <button
              type="button"
              className="logout-btn"
              onClick={handleLogout}
            >
              <FaSignOutAlt />

              <span>
                Logout
              </span>
            </button>
          </>
        ) : (
          <>
            {/* Login */}

            <Link
              to="/login"
              className="login-nav-btn"
            >
              <FaSignInAlt />

              <span>
                Login
              </span>
            </Link>


            {/* Register */}

            <Link
              to="/register"
              className="register-nav-btn"
            >
              <FaUserPlus />

              <span>
                Get Started
              </span>
            </Link>
          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar;