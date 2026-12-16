import { useParams } from "react-router-dom";
import { useAppSelector } from "../redux/hooks";

function Profile() {
  const { id } = useParams();
  const student = useAppSelector((state) => state.placement.student);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Student Profile
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Academic &amp; placement eligibility summary
          </p>
        </div>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
          Placement Eligible
        </span>
      </div>

      <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <dt className="text-xs font-medium uppercase text-slate-500 dark:text-slate-400">
            Name
          </dt>
          <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
            {student.name}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase text-slate-500 dark:text-slate-400">
            Roll Number / Route ID
          </dt>
          <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
            {student.rollNumber} (ID: {id ?? student.id})
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase text-slate-500 dark:text-slate-400">
            Department &amp; Semester
          </dt>
          <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
            {student.department} • Semester {student.semester}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase text-slate-500 dark:text-slate-400">
            Email
          </dt>
          <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
            {student.email}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase text-slate-500 dark:text-slate-400">
            CGPA
          </dt>
          <dd className="mt-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
            {student.cgpa.toFixed(2)}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase text-slate-500 dark:text-slate-400">
            Attendance &amp; Backlogs
          </dt>
          <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
            {student.attendance}% • {student.backlogs} Backlogs
          </dd>
        </div>
      </dl>
    </div>
  );
}

export default Profile;
