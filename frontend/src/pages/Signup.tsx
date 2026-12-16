import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { signupSchema, type SignupForm } from "../schemas/signupSchema";
import { signup } from "../services/authService";
import { getApiError } from "../utils/apiError";

function Signup() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupForm) => {
    setApiError("");

    try {
      await signup({
        name: data.name,
        email: data.email,
        password: data.password,
      });
      navigate("/login");
    } catch (error) {
      setApiError(getApiError(error));
    }
  };

  return (
    <main className="form-card">
      <h2>Create Account</h2>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label htmlFor="name">Name</label>
        <input id="name" autoComplete="name" {...register("name")} />
        {errors.name && <p className="error">{errors.name.message}</p>}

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
          autoComplete="new-password"
          {...register("password")}
        />
        {errors.password && (
          <p className="error">{errors.password.message}</p>
        )}

        <label htmlFor="confirmPassword">Confirm Password</label>
        <input
          id="confirmPassword"
          type="password"
          autoComplete="new-password"
          {...register("confirmPassword")}
        />
        {errors.confirmPassword && (
          <p className="error">{errors.confirmPassword.message}</p>
        )}

        {apiError && (
          <p role="alert" className="error">
            {apiError}
          </p>
        )}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Registering..." : "Signup"}
        </button>
      </form>

      <p className="form-footer">
        Already registered? <Link to="/login">Login</Link>
      </p>
    </main>
  );
}

export default Signup;
