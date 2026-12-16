import { Link } from "react-router-dom";
import StatCard from "../components/StatCard";
import UpdateCard from "../components/UpdateCard";
import { useAppSelector } from "../redux/hooks";

function Home() {
  const { isLoggedIn, user } = useAppSelector((state) => state.auth);
  const { drives, updates, monitors } = useAppSelector(
    (state) => state.placement
  );

  const activeDrives = drives.filter((d) => d.status !== "Completed").length;
  const assignedMonitors = drives.filter((d) => d.assignedMonitorId).length;

  return (
    <div className="space-y-10">
      <section className="overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 px-6 py-12 text-white shadow-lg sm:px-10">
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-100">
            Campus Placement Portal
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Placement Tracking System
          </h1>
          <p className="text-base text-indigo-100 sm:text-lg">
            One unified React &amp; TypeScript portal where students track their
            academic marks and live placement updates, and faculty coordinators
            assign and supervise campus recruitment drives.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            {isLoggedIn && user ? (
              <Link
                to={
                  user.role === "faculty" ? "/dashboard/faculty" : "/dashboard"
                }
                className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 shadow transition hover:bg-indigo-50"
              >
                Go to {user.role === "faculty" ? "Faculty Monitor" : "Dashboard"}
              </Link>
            ) : (
              <>
                <Link
                  to="/login?role=student"
                  className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 shadow transition hover:bg-indigo-50"
                >
                  Student Login
                </Link>
                <Link
                  to="/login?role=faculty"
                  className="rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  Faculty Login
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Active & Upcoming Drives"
          value={activeDrives}
          helper={`${drives.length} total drives registered this season`}
          tone="emerald"
        />
        <StatCard
          label="Drives With Assigned Monitors"
          value={`${assignedMonitors} / ${drives.length}`}
          helper={`${monitors.length} faculty monitors available`}
        />
        <StatCard
          label="Recent Placement Updates"
          value={updates.length}
          helper="Real-time alerts from placement monitors"
          tone="indigo"
        />
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            For Students
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li>• View semester-wise internal, external, and total marks.</li>
            <li>• Track CGPA, attendance percentage, and backlog eligibility.</li>
            <li>• Browse campus placement drives, apply, and read live updates.</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            For Faculty Coordinators
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li>• Create and schedule new company placement drives.</li>
            <li>• Assign or reassign faculty drive monitors and instructions.</li>
            <li>• Update drive stages and publish placement alerts instantly.</li>
          </ul>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Latest Placement Announcements
          </h2>
          <Link
            to={isLoggedIn ? "/dashboard/placements" : "/login?role=student"}
            className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
          >
            View all updates
          </Link>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {updates.slice(0, 3).map((item) => (
            <UpdateCard key={item.id} update={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
