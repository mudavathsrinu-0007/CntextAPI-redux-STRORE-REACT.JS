type StatTone = "default" | "indigo" | "emerald" | "amber";

interface StatCardProps {
  label: string;
  value: string | number;
  helper?: string;
  tone?: StatTone;
}

const VALUE_TONE_CLASSES: Record<StatTone, string> = {
  default: "text-slate-900 dark:text-white",
  indigo: "text-indigo-600 dark:text-indigo-400",
  emerald: "text-emerald-600 dark:text-emerald-400",
  amber: "text-amber-600 dark:text-amber-400",
};

/** Reusable metric card for dashboards and summary grids. */
function StatCard({ label, value, helper, tone = "default" }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <p className={`mt-2 text-2xl font-bold sm:text-3xl ${VALUE_TONE_CLASSES[tone]}`}>
        {value}
      </p>
      {helper && (
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {helper}
        </p>
      )}
    </div>
  );
}

export default StatCard;
