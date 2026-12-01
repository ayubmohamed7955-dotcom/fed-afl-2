import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "/src/auth/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <>
        <nav className="navbar">
            {user?.role === "Manager" && (
                <>
                    <NavLink to="/jobs" end>Jobs</NavLink>
                    <NavLink to="/jobs/new">Opret job</NavLink>
                    <NavLink to="/models/new">Opret model</NavLink>
                    <NavLink to="/managers/new">Opret manager</NavLink>
                </>
            )}
            {user?.role == "Model" && <NavLink to="/my-jobs">Mine jobs</NavLink>}
            <button onClick={handleLogout}>Log ud</button>
        </nav>
        <main className="container">
            <Outlet />
        </main>
    </>
  );
}  