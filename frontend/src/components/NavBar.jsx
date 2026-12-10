import { Link, NavLink, useNavigate } from "react-router-dom";
import PropTypes from "prop-types";
import { userShape } from "../propShapes.js";
import "./NavBar.css";

export default function NavBar({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await onLogout();
    navigate("/events");
  };

  return (
    <header className="navbar">
      <nav className="navbar-inner" aria-label="Main">
        <Link to="/" className="navbar-brand">
          <img src="/earth.svg" alt="" width="28" height="28" />
          EarthWatch
        </Link>
        <div className="navbar-menu">
          <ul className="navbar-links">
            <li>
              <NavLink to="/events" end>
                Events
              </NavLink>
            </li>
            <li>
              <NavLink to="/events/summary">Event Summary</NavLink>
            </li>
            <li>
              <NavLink to="/stations" end>
                Stations
              </NavLink>
            </li>
            <li>
              <NavLink to="/stations/dashboard">Station Dashboard</NavLink>
            </li>
          </ul>

          {/* nothing until the session check finishes, so it doesn't flicker */}
          {user !== undefined && (
            <div className="navbar-account">
              {user ? (
                <>
                  <span className="navbar-user">
                    Signed in as <strong>{user.username}</strong>
                  </span>
                  <button
                    type="button"
                    className="btn btn-secondary navbar-btn"
                    onClick={handleLogout}
                  >
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <NavLink to="/login">Log in</NavLink>
                  <Link to="/register" className="btn navbar-btn">
                    Sign up
                  </Link>
                </>
              )}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

NavBar.propTypes = {
  user: userShape,
  onLogout: PropTypes.func.isRequired,
};
