import { NavLink, Outlet } from "react-router-dom";
import { useAppSelector } from "../redux/hooks";

function Dashboard() {
  const user = useAppSelector((state) => state.auth.user);
  const isFaculty = user?.role === "faculty";

  const tabClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3.5 py-2 text-sm font-medium transition ${
      isActive
        ? "bg-indigo-600 text-white shadow-sm"
        : "bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
    }`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            {isFaculty ? "Faculty Coordinator Workspace" : "Student Workspace"}
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            Welcome, {user?.name}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {user?.department} • {user?.email}
          </p>
        </div>

        <nav
          aria-label="Dashboard sections"
          className="flex flex-wrap items-center gap-2"
        >
          <NavLink to="/dashboard" end className={tabClass}>
            Overview
          </NavLink>
          {isFaculty ? (
            <>
              <NavLink to="/dashboard/faculty" className={tabClass}>
                Assign Drive Monitors
              </NavLink>

              <NavLink to="/dashboard/placements" className={tabClass}>
                All Drives &amp; Updates
              </NavLink>

              <NavLink to="/dashboard/marks" className={tabClass}>
                Student Marks
              </NavLink>


            </>

          ) : (
            <>
              <NavLink to="/dashboard/marks" className={tabClass}>
                Marks &amp; CGPA
              </NavLink>
              <NavLink to="/dashboard/placements" className={tabClass}>
                Placement Updates
              </NavLink>
              <NavLink to="/dashboard/profile/101" className={tabClass}>
                Profile
              </NavLink>
            </>

            
          )}
        </nav>
      </div>

      <Outlet />
    </div>
  );
}

export default Dashboard;
