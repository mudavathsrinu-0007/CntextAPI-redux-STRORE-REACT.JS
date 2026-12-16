import { decrement, increment, reset } from "../redux/counterSlice";
import { useAppDispatch, useAppSelector } from "../redux/hooks";

export function Counter() {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        aria-label="Increment value"
        onClick={() => dispatch(increment())}
        className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700"
      >
        Increment
      </button>
      <span className="min-w-8 text-center font-semibold">{count}</span>
      <button
        type="button"
        aria-label="Decrement value"
        onClick={() => dispatch(decrement())}
        className="rounded-lg bg-slate-200 px-3 py-1.5 text-sm font-medium text-slate-900 hover:bg-slate-300 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
      >
        Decrement
      </button>
      <button
        type="button"
        aria-label="Reset value"
        onClick={() => dispatch(reset())}
        className="rounded-lg bg-rose-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-rose-700"
      >
        Reset
      </button>
    </div>
  );
}
