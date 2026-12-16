import { useMemo, useState } from "react";
import UpdateCard from "../components/UpdateCard";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { applyToDrive } from "../redux/placementSlice";
import type { DriveStatus } from "../types/placement";

const STATUS_BADGE_CLASSES: Record<DriveStatus, string> = {
  Upcoming: "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300",
  Ongoing: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  Completed: "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
};

function Placements() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const { student, drives, updates } = useAppSelector(
    (state) => state.placement
  );

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | DriveStatus>("All");

  const filteredDrives = useMemo(() => {
    const query = search.trim().toLowerCase();
    return drives.filter((drive) => {
      const matchesStatus =
        statusFilter === "All" || drive.status === statusFilter;
      const matchesQuery =
        !query ||
        drive.company.toLowerCase().includes(query) ||
        drive.role.toLowerCase().includes(query) ||
        (drive.assignedMonitorName?.toLowerCase().includes(query) ?? false);
      return matchesStatus && matchesQuery;
    });
  }, [drives, search, statusFilter]);

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search company, role, or drive monitor..."
            aria-label="Search placement drives"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white sm:max-w-xs"
          />

          <div className="flex flex-wrap gap-1.5">
            {(["All", "Upcoming", "Ongoing", "Completed"] as const).map(
              (status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    statusFilter === status
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                  }`}
                >
                  {status}
                </button>
              )
            )}
          </div>
        </div>

        <div className="space-y-4">
          {filteredDrives.map((drive) => {
            const isEligible =
              student.cgpa >= drive.minCgpa &&
              student.backlogs <= drive.maxBacklogs &&
              drive.departments.includes(student.department);

            return (
              <article
                key={drive.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {drive.company}
                      </h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_BADGE_CLASSES[drive.status]}`}
                      >
                        {drive.status}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                      {drive.role} • {drive.packageLpa} LPA
                    </p>
                  </div>

                  {user?.role === "student" && (
                    <div className="flex items-center gap-2">
                      {drive.studentStatus === "Not Applied" ? (
                        <button
                          type="button"
                          disabled={!isEligible || drive.status === "Completed"}
                          onClick={() => dispatch(applyToDrive(drive.id))}
                          className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300 dark:disabled:bg-slate-700"
                        >
                          {isEligible ? "Apply Now" : "Not Eligible"}
                        </button>
                      ) : (
                        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                          Status: {drive.studentStatus}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-4 grid gap-2 text-xs text-slate-600 dark:text-slate-300 sm:grid-cols-2">
                  <p>
                    <span className="font-semibold">Date:</span>{" "}
                    {drive.driveDate}
                  </p>
                  <p>
                    <span className="font-semibold">Venue:</span> {drive.venue}
                  </p>
                  <p>
                    <span className="font-semibold">Criteria:</span> Min CGPA{" "}
                    {drive.minCgpa} • Max Backlogs {drive.maxBacklogs}
                  </p>
                  <p>
                    <span className="font-semibold">Drive Monitor:</span>{" "}
                    {drive.assignedMonitorName ? (
                      <span className="font-medium text-indigo-600 dark:text-indigo-400">
                        {drive.assignedMonitorName}
                      </span>
                    ) : (
                      <span className="text-amber-600 dark:text-amber-400">
                        Unassigned
                      </span>
                    )}
                  </p>
                </div>

                <p className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600 dark:bg-slate-950 dark:text-slate-300">
                  <span className="font-semibold">Monitor Note:</span>{" "}
                  {drive.monitorNotes}
                </p>
              </article>
            );
          })}

          {filteredDrives.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
              No placement drives match your filter.
            </div>
          )}
        </div>
      </div>

      <aside className="space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Live Placement Updates
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Announcements posted by assigned faculty monitors
          </p>

          <div className="mt-4 space-y-3">
            {updates.map((update) => (
              <UpdateCard key={update.id} update={update} />
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}

export default Placements;
