import { Link } from "react-router-dom";
import StatCard from "../components/StatCard";
import UpdateCard from "../components/UpdateCard";
import { useAppSelector } from "../redux/hooks";

function Overview() {
  const user = useAppSelector((state) => state.auth.user);
  const { student, marks, drives, updates } = useAppSelector(
    (state) => state.placement
  );

  const avgScore = Math.round(
    marks.reduce((sum, item) => sum + item.total, 0) / marks.length
  );
  const selectedCount = drives.filter(
    (d) => d.studentStatus === "Selected" || d.studentStatus === "Shortlisted"
  ).length;
  const unassignedCount = drives.filter((d) => !d.assignedMonitorId).length;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Student CGPA"
          value={student.cgpa.toFixed(2)}
          helper={`Average score: ${avgScore}% • ${student.backlogs} backlogs`}
          tone="indigo"
        />
        <StatCard
          label="Attendance"
          value={`${student.attendance}%`}
          helper="Eligible for all campus drives"
          tone="emerald"
        />
        <StatCard
          label={
            user?.role === "faculty"
              ? "Drives Needing Monitor"
              : "Shortlisted / Selected"
          }
          value={user?.role === "faculty" ? unassignedCount : selectedCount}
          helper={`Across ${drives.length} total drives`}
          tone="amber"
        />
        <StatCard
          label="Placement Updates"
          value={updates.length}
          helper={`Latest: ${updates[0]?.postedAt ?? "None"}`}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Recent Placement Updates
            </h2>
            <Link
              to="/dashboard/placements"
              className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Open Placements
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {updates.slice(0, 3).map((update) => (
              <UpdateCard key={update.id} update={update} />
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Quick Actions
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Link
              to="/dashboard/marks"
              className="rounded-xl border border-slate-200 p-4 transition hover:border-indigo-400 hover:bg-indigo-50/40 dark:border-slate-800 dark:hover:border-indigo-700 dark:hover:bg-indigo-950/30"
            >
              <p className="font-semibold text-slate-900 dark:text-white">
                View Subject Marks
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Inspect internal, external, and grade breakdown
              </p>
            </Link>
            <Link
              to="/dashboard/placements"
              className="rounded-xl border border-slate-200 p-4 transition hover:border-indigo-400 hover:bg-indigo-50/40 dark:border-slate-800 dark:hover:border-indigo-700 dark:hover:bg-indigo-950/30"
            >
              <p className="font-semibold text-slate-900 dark:text-white">
                Browse Drives
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Check eligibility, apply, and view drive monitors
              </p>
            </Link>
            {user?.role === "faculty" && (
              <Link
                to="/dashboard/faculty"
                className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 transition hover:bg-indigo-100/70 dark:border-indigo-900 dark:bg-indigo-950/40 dark:hover:bg-indigo-950/70 sm:col-span-2"
              >
                <p className="font-semibold text-indigo-700 dark:text-indigo-300">
                  Faculty Drive Monitor Assignment
                </p>
                <p className="mt-1 text-xs text-indigo-600/80 dark:text-indigo-400">
                  Assign faculty monitors to drives, update status, and post alerts
                </p>
              </Link>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Overview;
