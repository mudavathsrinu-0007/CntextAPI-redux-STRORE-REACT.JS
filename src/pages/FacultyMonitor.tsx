import { useState } from "react";
import CreateDriveForm from "../components/CreateDriveForm";
import PostUpdateForm from "../components/PostUpdateForm";
import StatCard from "../components/StatCard";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import {
  assignDriveMonitor,
  updateDriveStatus,
} from "../redux/placementSlice";
import type { DriveStatus } from "../types/placement";

function FacultyMonitor() {
  const dispatch = useAppDispatch();
  const { drives, monitors } = useAppSelector((state) => state.placement);

  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState("");

  const unassignedCount = drives.filter((d) => !d.assignedMonitorId).length;
  const totalApplicants = drives.reduce((sum, d) => sum + d.applicantCount, 0);

  return (
    <div className="space-y-6">
      {feedback && (
        <div
          role="status"
          className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300"
        >
          <span>{feedback}</span>
          <button
            type="button"
            onClick={() => setFeedback("")}
            className="text-xs font-semibold underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Drives" value={drives.length} />
        <StatCard
          label="Unassigned Monitors"
          value={unassignedCount}
          tone="amber"
        />
        <StatCard
          label="Faculty Monitors"
          value={monitors.length}
          tone="indigo"
        />
        <StatCard
          label="Total Applicants"
          value={totalApplicants}
          tone="emerald"
        />
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Assign Drive Monitors &amp; Supervise Drives
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Assign a faculty monitor to each placement drive, update status, and
          leave coordination notes for students.
        </p>

        <div className="mt-5 space-y-4">
          {drives.map((drive) => {
            const draftNote = noteDrafts[drive.id] ?? drive.monitorNotes;

            return (
              <div
                key={drive.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {drive.company}
                      </h3>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        ({drive.id})
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      {drive.role} • {drive.packageLpa} LPA • {drive.driveDate} •{" "}
                      {drive.venue}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Applicants: {drive.applicantCount} • Min CGPA:{" "}
                      {drive.minCgpa}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div>
                      <label
                        htmlFor={`monitor-${drive.id}`}
                        className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300"
                      >
                        Assigned Monitor
                      </label>
                      <select
                        id={`monitor-${drive.id}`}
                        value={drive.assignedMonitorId ?? ""}
                        onChange={(e) => {
                          dispatch(
                            assignDriveMonitor({
                              driveId: drive.id,
                              monitorId: e.target.value || null,
                            })
                          );
                          setFeedback(
                            `Updated drive monitor for ${drive.company}.`
                          );
                        }}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      >
                        <option value="">Unassigned</option>
                        {monitors.map((monitor) => (
                          <option key={monitor.id} value={monitor.id}>
                            {monitor.name} ({monitor.department})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor={`status-${drive.id}`}
                        className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300"
                      >
                        Drive Status
                      </label>
                      <select
                        id={`status-${drive.id}`}
                        value={drive.status}
                        onChange={(e) => {
                          dispatch(
                            updateDriveStatus({
                              driveId: drive.id,
                              status: e.target.value as DriveStatus,
                            })
                          );
                          setFeedback(
                            `Changed ${drive.company} status to ${e.target.value}.`
                          );
                        }}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      >
                        <option value="Upcoming">Upcoming</option>
                        <option value="Ongoing">Ongoing</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <input
                    type="text"
                    value={draftNote}
                    onChange={(e) =>
                      setNoteDrafts((prev) => ({
                        ...prev,
                        [drive.id]: e.target.value,
                      }))
                    }
                    aria-label={`Monitor notes for ${drive.company}`}
                    placeholder="Add coordination instructions for students..."
                    className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      dispatch(
                        assignDriveMonitor({
                          driveId: drive.id,
                          monitorId: drive.assignedMonitorId,
                          notes: draftNote,
                        })
                      );
                      setFeedback(`Saved monitor notes for ${drive.company}.`);
                    }}
                    className="rounded-lg bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-700"
                  >
                    Save Note
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <CreateDriveForm onSuccess={setFeedback} />
        <PostUpdateForm onSuccess={setFeedback} />
      </div>
    </div>
  );
}

export default FacultyMonitor;
