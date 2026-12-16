import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { addPlacementDrive } from "../redux/placementSlice";
import {
  createDriveSchema,
  type CreateDriveFormValues,
} from "../schemas/placementSchemas";

interface CreateDriveFormProps {
  onSuccess: (message: string) => void;
}

const INPUT_CLASS =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white";
const LABEL_CLASS =
  "mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300";

/** Faculty form for scheduling a new placement drive using React Hook Form + Zod. */
function CreateDriveForm({ onSuccess }: CreateDriveFormProps) {
  const dispatch = useAppDispatch();
  const monitors = useAppSelector((state) => state.placement.monitors);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateDriveFormValues>({
    resolver: zodResolver(createDriveSchema),
    defaultValues: {
      company: "",
      role: "",
      packageLpa: 7.5,
      minCgpa: 7.0,
      driveDate: "2026-12-28",
      venue: "",
      monitorId: monitors[0]?.id ?? "",
      monitorNotes: "",
    },
  });

  const onSubmit = (data: CreateDriveFormValues) => {
    dispatch(
      addPlacementDrive({
        company: data.company,
        role: data.role,
        packageLpa: data.packageLpa,
        driveDate: data.driveDate,
        venue: data.venue,
        minCgpa: data.minCgpa,
        maxBacklogs: 0,
        departments: ["CSE", "IT", "ECE"],
        monitorId: data.monitorId || null,
        monitorNotes: data.monitorNotes,
      })
    );

    onSuccess(`Added drive for ${data.company} and assigned monitor.`);
    reset();
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-lg font-bold text-slate-900 dark:text-white">
        Schedule New Placement Drive
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-3" noValidate>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="drive-company" className={LABEL_CLASS}>
              Company Name
            </label>
            <input
              id="drive-company"
              type="text"
              placeholder="e.g., Accenture"
              aria-invalid={Boolean(errors.company)}
              className={INPUT_CLASS}
              {...register("company")}
            />
            {errors.company && (
              <p role="alert" className="mt-1 text-xs text-rose-600">
                {errors.company.message}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="drive-role" className={LABEL_CLASS}>
              Job Role
            </label>
            <input
              id="drive-role"
              type="text"
              placeholder="e.g., Software Analyst"
              aria-invalid={Boolean(errors.role)}
              className={INPUT_CLASS}
              {...register("role")}
            />
            {errors.role && (
              <p role="alert" className="mt-1 text-xs text-rose-600">
                {errors.role.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor="drive-package" className={LABEL_CLASS}>
              Package (LPA)
            </label>
            <input
              id="drive-package"
              type="number"
              step="0.1"
              aria-invalid={Boolean(errors.packageLpa)}
              className={INPUT_CLASS}
              {...register("packageLpa", { valueAsNumber: true })}
            />
            {errors.packageLpa && (
              <p role="alert" className="mt-1 text-xs text-rose-600">
                {errors.packageLpa.message}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="drive-cgpa" className={LABEL_CLASS}>
              Min CGPA
            </label>
            <input
              id="drive-cgpa"
              type="number"
              step="0.1"
              aria-invalid={Boolean(errors.minCgpa)}
              className={INPUT_CLASS}
              {...register("minCgpa", { valueAsNumber: true })}
            />
            {errors.minCgpa && (
              <p role="alert" className="mt-1 text-xs text-rose-600">
                {errors.minCgpa.message}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="drive-date" className={LABEL_CLASS}>
              Drive Date
            </label>
            <input
              id="drive-date"
              type="date"
              aria-invalid={Boolean(errors.driveDate)}
              className={INPUT_CLASS}
              {...register("driveDate")}
            />
            {errors.driveDate && (
              <p role="alert" className="mt-1 text-xs text-rose-600">
                {errors.driveDate.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="drive-venue" className={LABEL_CLASS}>
              Venue
            </label>
            <input
              id="drive-venue"
              type="text"
              placeholder="e.g., Block B Seminar Hall"
              aria-invalid={Boolean(errors.venue)}
              className={INPUT_CLASS}
              {...register("venue")}
            />
            {errors.venue && (
              <p role="alert" className="mt-1 text-xs text-rose-600">
                {errors.venue.message}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="drive-monitor" className={LABEL_CLASS}>
              Assign Faculty Monitor
            </label>
            <select
              id="drive-monitor"
              className={INPUT_CLASS}
              {...register("monitorId")}
            >
              <option value="">Unassigned</option>
              {monitors.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.department})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="drive-notes" className={LABEL_CLASS}>
            Monitor Instructions
          </label>
          <input
            id="drive-notes"
            type="text"
            placeholder="Reporting time, dress code, documents..."
            aria-invalid={Boolean(errors.monitorNotes)}
            className={INPUT_CLASS}
            {...register("monitorNotes")}
          />
          {errors.monitorNotes && (
            <p role="alert" className="mt-1 text-xs text-rose-600">
              {errors.monitorNotes.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Create Drive &amp; Assign Monitor
        </button>
      </form>
    </section>
  );
}

export default CreateDriveForm;
