import { LogIn, LogOut, UserPlus } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { currentUser, isAuthenticated, logout } = useAuth();

  return (
    <header className="navbar">
      <NavLink to="/" className="brand" aria-label="Go to homepage">
        Campus Pantry
      </NavLink>

      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/">Home</NavLink>
        {isAuthenticated && <NavLink to="/dashboard">Dashboard</NavLink>}
      </nav>

      <div className="nav-actions">
        {isAuthenticated ? (
          <>
            <span className="user-pill">{currentUser.name}</span>
            <button className="icon-button" type="button" onClick={logout} title="Logout">
              <LogOut size={18} />
            </button>
          </>
        ) : (
          <>
            <NavLink className="button secondary" to="/login">
              <LogIn size={17} />
              Login
            </NavLink>
            <NavLink className="button primary" to="/register">
              <UserPlus size={17} />
              Register
            </NavLink>
          </>
        )}
      </div>
    </header>
  );
}
