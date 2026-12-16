import type { PlacementUpdate } from "../types/placement";

interface UpdateCardProps {
  update: PlacementUpdate;
}

/** Displays a single placement announcement card consistently across views. */
function UpdateCard({ update }: UpdateCardProps) {
  return (
    <article className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
          {update.category}
        </span>
        <span className="text-[11px] text-slate-400">{update.postedAt}</span>
      </div>
      <h3 className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
        {update.title}
      </h3>
      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
        {update.message}
      </p>
      <p className="mt-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
        Posted by {update.postedBy}
      </p>
    </article>
  );
}

export default UpdateCard;
