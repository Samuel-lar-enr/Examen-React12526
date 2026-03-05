import { use } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Layout = () => {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-lg transition-colors ${
      isActive
        ? "text-indigo-600 text-white font-semibold border-b-2 border-indigo-600"
        : "text-gray-600 hover:text-indigo-600"
    }`;

    const {user, logout} = use(AuthContext)
    

  return (
    <div className="min-h-screen bg-gray-850">
      <nav className="navbar">
        <div className="navbar-links">
          <NavLink to="/" className="nav-link">
            Home
          </NavLink>
          <div className="space-x-4">
            <NavLink to="/games" className={linkClass}>
              Juegos
            </NavLink>
            <NavLink to="/favoritos" className={linkClass}>
              Favoritos
            </NavLink>
            {!user && (<NavLink to="/login" className={linkClass}>
              Login
            </NavLink>)}
            {user && (<button className="btn btn-danger"
            onClick={() =>logout()}>Desloguearte
            </button>)}
            
          </div>
        </div>
      </nav>
      <main>
        <Outlet />
      </main>
      <footer className="footer sticky ">
        <h3 className="card-body text-black font-bold">Samuel Lara Enríquez | Samuel-lar-enr</h3>
        <a href="https://github.com/Samuel-lar-enr" target="_plank" className="footer-link text-black font-bold">Samuel-lar-enr</a>
      </footer>
    </div>
  );
};

export default Layout;
