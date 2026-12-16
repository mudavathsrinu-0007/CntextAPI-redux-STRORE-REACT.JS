import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { loginSchema, type LoginForm } from "../schemas/loginSchema";
import { login } from "../services/authService";
import { getApiError } from "../utils/apiError";

function Login() {
  const [apiError, setApiError] = useState("");
  const [success, setSuccess] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    setApiError("");
    setSuccess("");

    try {
      const response = await login(data);

      if (!response.token) {
        throw new Error("Missing authentication token");
      }

      setSuccess("Login successful. Token received.");
    } catch (error) {
      setApiError(getApiError(error));
    }
  };

  return (
    <main className="form-card">
      <h2>Login</h2>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          {...register("email")}
        />
        {errors.email && <p className="error">{errors.email.message}</p>}

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          {...register("password")}
        />
        {errors.password && (
          <p className="error">{errors.password.message}</p>
        )}

        {apiError && (
          <p role="alert" className="error">
            {apiError}
          </p>
        )}

        {success && (
          <p role="status" className="success">
            {success}
          </p>
        )}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="form-footer">
        Don&apos;t have an account? <Link to="/signup">Signup</Link>
      </p>
    </main>
  );
}

export default Login;
