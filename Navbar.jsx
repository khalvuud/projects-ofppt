import { Link, useLocation, useNavigate } from "react-router-dom";
import { clearUser, getStoredUser } from "./auth";

export default function Navbar() {
  const user = getStoredUser();
  const location = useLocation();
  const navigate = useNavigate();

  if (!user) return null;

  const role = String(user.role || "").trim().toLowerCase();

  const logout = () => {
    clearUser();
    navigate("/login", { replace: true });
  };

  const citizenLinks = [
    { to: "/citizen", label: "Home" },
    { to: "/citizen/reclamations/new", label: "Add Reclamation" },
    { to: "/citizen/reclamations", label: "My Reclamations" },
    { to: "/citizen/profile", label: "Profile" }
  ];

  const adminLinks = [
    { to: "/admin", label: "Dashboard" },
    { to: "/admin/reclamations", label: "Reclamations" },
    { to: "/admin/users", label: "Users" },
    { to: "/admin/profile", label: "Profile" }
  ];

  const links = role === "admin" ? adminLinks : citizenLinks;

  return (
    <header className="navbar">
      <div className="navbar-left">
        <h2 className="navbar-brand">
          {role === "admin" ? "Admin Panel" : "Citizen Space"}
        </h2>
      </div>

      <nav className="navbar-links">
        {links.map((link) => {
          const active =
            location.pathname === link.to ||
            (link.to !== `/${role}` && location.pathname.startsWith(link.to));

          return (
            <Link
              key={link.to}
              to={link.to}
              className={active ? "nav-link active" : "nav-link"}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="navbar-right">
        <div className="navbar-user">
          <span>{user.name}</span>
          <small>{user.role}</small>
        </div>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </header>
  );
}
