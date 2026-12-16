import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { addPlacementUpdate } from "../redux/placementSlice";
import {
  postUpdateSchema,
  type PostUpdateFormValues,
} from "../schemas/placementSchemas";

interface PostUpdateFormProps {
  onSuccess: (message: string) => void;
}

const INPUT_CLASS =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white";
const LABEL_CLASS =
  "mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300";

/** Faculty form for publishing placement announcements using React Hook Form + Zod. */
function PostUpdateForm({ onSuccess }: PostUpdateFormProps) {
  const dispatch = useAppDispatch();
  const userName = useAppSelector((state) => state.auth.user?.name);
  const drives = useAppSelector((state) => state.placement.drives);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PostUpdateFormValues>({
    resolver: zodResolver(postUpdateSchema),
    defaultValues: {
      title: "",
      category: "Drive Alert",
      driveId: drives[0]?.id ?? "",
      message: "",
    },
  });

  const onSubmit = (data: PostUpdateFormValues) => {
    dispatch(
      addPlacementUpdate({
        title: data.title,
        message: data.message,
        category: data.category,
        driveId: data.driveId || undefined,
        postedBy: userName ?? "Placement Faculty",
      })
    );

    onSuccess(`Published placement update: "${data.title}"`);
    reset();
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-lg font-bold text-slate-900 dark:text-white">
        Post Placement Update
      </h2>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        Updates appear immediately in the student Placement Updates feed.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-3" noValidate>
        <div>
          <label htmlFor="update-title" className={LABEL_CLASS}>
            Headline
          </label>
          <input
            id="update-title"
            type="text"
            placeholder="e.g., Zoho Corp Pre-Placement Talk Timing"
            aria-invalid={Boolean(errors.title)}
            className={INPUT_CLASS}
            {...register("title")}
          />
          {errors.title && (
            <p role="alert" className="mt-1 text-xs text-rose-600">
              {errors.title.message}
            </p>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="update-category" className={LABEL_CLASS}>
              Category
            </label>
            <select
              id="update-category"
              className={INPUT_CLASS}
              {...register("category")}
            >
              <option value="Drive Alert">Drive Alert</option>
              <option value="Schedule">Schedule</option>
              <option value="Result">Result</option>
              <option value="General">General</option>
            </select>
          </div>
          <div>
            <label htmlFor="update-drive" className={LABEL_CLASS}>
              Related Drive
            </label>
            <select
              id="update-drive"
              className={INPUT_CLASS}
              {...register("driveId")}
            >
              <option value="">General Announcement</option>
              {drives.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.company} ({d.id})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="update-message" className={LABEL_CLASS}>
            Message
          </label>
          <textarea
            id="update-message"
            rows={4}
            placeholder="Share venue changes, shortlist counts, or interview schedules..."
            aria-invalid={Boolean(errors.message)}
            className={INPUT_CLASS}
            {...register("message")}
          />
          {errors.message && (
            <p role="alert" className="mt-1 text-xs text-rose-600">
              {errors.message.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          Publish Placement Update
        </button>
      </form>
    </section>
  );
}

export default PostUpdateForm;
