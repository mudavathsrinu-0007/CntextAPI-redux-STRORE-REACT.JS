import { Link, NavLink, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { logout } from "../redux/authSlice";
import { useAppDispatch, useAppSelector } from "../redux/hooks";

function Navbar() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { isLoggedIn, user } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-1.5 text-sm font-medium transition ${
      isActive
        ? "bg-indigo-600 text-white shadow-sm"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white shadow-sm">
            PTS
          </div>
          <div>
            <p className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
              Placement Tracking System
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Campus Marks, Drives &amp; Monitor Portal
            </p>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex flex-wrap items-center gap-2"
        >
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          {isLoggedIn && (
            <>
              <NavLink to="/dashboard" className={navLinkClass}>
                Dashboard
              </NavLink>
              {user?.role === "student" ? (
                <>
                  <NavLink to="/dashboard/marks" className={navLinkClass}>
                    Marks
                  </NavLink>
                  <NavLink to="/dashboard/placements" className={navLinkClass}>
                    Placements
                  </NavLink>
                </>
              ) : (
                <NavLink to="/dashboard/faculty" className={navLinkClass}>
                  Drive Monitors
                </NavLink>
              )}
            </>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </button>

          {isLoggedIn && user ? (
            <div className="flex items-center gap-2 pl-1">
              <span className="hidden rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold capitalize text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 sm:inline-block">
                {user.role}: {user.name}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg bg-rose-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-rose-700"
              >
                Logout
              </button>
            </div>
          ) : (
            <NavLink
              to="/login"
              className="rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700"
            >
              Login
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
