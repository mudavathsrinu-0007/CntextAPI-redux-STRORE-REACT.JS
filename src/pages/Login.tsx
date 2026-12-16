import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router-dom";
import { login } from "../redux/authSlice";
import { useAppDispatch } from "../redux/hooks";
import { loginSchema, type LoginFormValues } from "../schemas/placementSchemas";
import type { UserRole } from "../types/placement";

const INPUT_CLASS =
  "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white";

function Login() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const defaultRole: UserRole =
    searchParams.get("role") === "faculty" ? "faculty" : "student";

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      name: defaultRole === "faculty" ? "Dr. Ananya Rao" : "Srinu Mudavath",
      email:
        defaultRole === "faculty"
          ? "ananya.rao@campus.edu"
          : "srinu.mudavath@campus.edu",
      password: "password123",
      role: defaultRole,
    },
  });

  const selectedRole = watch("role");

  useEffect(() => {
    const paramRole = searchParams.get("role");
    if (paramRole === "faculty" || paramRole === "student") {
      setValue("role", paramRole);
    }
  }, [searchParams, setValue]);

  const handleRoleSwitch = (role: UserRole) => {
    setValue("role", role);
    if (role === "faculty") {
      setValue("name", "Dr. Ananya Rao");
      setValue("email", "ananya.rao@campus.edu");
    } else {
      setValue("name", "Srinu Mudavath");
      setValue("email", "srinu.mudavath@campus.edu");
    }
  };

  const onSubmit = (data: LoginFormValues) => {
    dispatch(login({ email: data.email, role: data.role, name: data.name }));
    navigate(data.role === "faculty" ? "/dashboard/faculty" : "/dashboard", {
      replace: true,
    });
  };

  return (
    <div className="mx-auto max-w-md py-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Sign in to PTS
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Choose Student or Faculty role to explore the portal
          </p>
        </div>

        <div
          role="group"
          aria-label="Select portal role"
          className="mb-6 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-800"
        >
          {(["student", "faculty"] as const).map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => handleRoleSwitch(role)}
              className={`rounded-lg py-2 text-sm font-semibold capitalize transition ${
                selectedRole === role
                  ? "bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              {role}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <input type="hidden" {...register("role")} />

          <div>
            <label
              htmlFor="name"
              className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Full Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Enter your name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className={INPUT_CLASS}
              {...register("name")}
            />
            {errors.name && (
              <p
                id="name-error"
                role="alert"
                className="mt-1 text-xs text-rose-600"
              >
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Campus Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@campus.edu"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={INPUT_CLASS}
              {...register("email")}
            />
            {errors.email && (
              <p
                id="email-error"
                role="alert"
                className="mt-1 text-xs text-rose-600"
              >
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Enter password"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? "password-error" : undefined
              }
              className={INPUT_CLASS}
              {...register("password")}
            />
            {errors.password && (
              <p
                id="password-error"
                role="alert"
                className="mt-1 text-xs text-rose-600"
              >
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            Login as {selectedRole === "faculty" ? "Faculty" : "Student"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
