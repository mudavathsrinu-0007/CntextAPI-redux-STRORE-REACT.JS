import { useMemo, useState } from "react";
import StatCard from "../components/StatCard";
import { useAppSelector } from "../redux/hooks";

function Marks() {
  const { student, marks } = useAppSelector((state) => state.placement);
  const [selectedSemester, setSelectedSemester] = useState<string>("all");

  const semesters = useMemo(
    () => Array.from(new Set(marks.map((m) => m.semester))).sort((a, b) => b - a),
    [marks]
  );

  const filteredMarks = useMemo(
    () =>
      selectedSemester === "all"
        ? marks
        : marks.filter((m) => m.semester === Number(selectedSemester)),
    [marks, selectedSemester]
  );

  const totalCredits = filteredMarks.reduce((acc, m) => acc + m.credits, 0);
  const averageScore =
    filteredMarks.length > 0
      ? Math.round(
          filteredMarks.reduce((acc, m) => acc + m.total, 0) /
            filteredMarks.length
        )
      : 0;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Student"
          value={student.name}
          helper={`${student.rollNumber} • ${student.department}`}
        />
        <StatCard
          label="Cumulative CGPA"
          value={student.cgpa.toFixed(2)}
          tone="indigo"
        />
        <StatCard
          label="Average Marks"
          value={`${averageScore}%`}
          tone="emerald"
        />
        <StatCard label="Total Credits" value={totalCredits} />
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Academic Marks Sheet
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Internal (40) + External (60) assessment breakdown
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="semester-filter"
              className="text-sm font-medium text-slate-600 dark:text-slate-300"
            >
              Semester:
            </label>
            <select
              id="semester-filter"
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              <option value="all">All Semesters</option>
              {semesters.map((sem) => (
                <option key={sem} value={sem}>
                  Semester {sem}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="py-3 pr-4">Code</th>
                <th className="py-3 pr-4">Subject</th>
                <th className="py-3 pr-4">Sem</th>
                <th className="py-3 pr-4">Internal</th>
                <th className="py-3 pr-4">External</th>
                <th className="py-3 pr-4">Total</th>
                <th className="py-3 pr-4">Grade</th>
                <th className="py-3">Credits</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredMarks.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/40"
                >
                  <td className="py-3 pr-4 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    {item.code}
                  </td>
                  <td className="py-3 pr-4 font-medium text-slate-900 dark:text-white">
                    {item.subject}
                  </td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">
                    Sem {item.semester}
                  </td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">
                    {item.internal}
                  </td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">
                    {item.external}
                  </td>
                  <td className="py-3 pr-4 font-bold text-slate-900 dark:text-white">
                    {item.total}
                  </td>
                  <td className="py-3 pr-4">
                    <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      {item.grade}
                    </span>
                  </td>
                  <td className="py-3 text-slate-600 dark:text-slate-300">
                    {item.credits}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Marks;
