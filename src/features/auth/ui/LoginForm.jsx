import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

import { login } from "../api/login";
import { getMe } from "@/entities/user/api/getMe";
import { useAuthStore } from "../model/useAuthStore";

import Loading from "@/shared/ui/loading/Loading";

import cls from "./Form.module.scss";

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm();

  const [loading, setLoading] = useState(false);

  const setUser = useAuthStore((state) => state.setUser);

  const navigate = useNavigate();
  const location = useLocation();

  // Получаем страницу, на которую пользователь хотел попасть
  const params = new URLSearchParams(location.search);
  const redirect = params.get("redirect") || "/";

  const submit = async (data) => {
    try {
      setLoading(true);

      const res = await login(data.email, data.password);

      localStorage.setItem("token", res.accessToken);

      const me = await getMe();

      setUser(me);

      // Возвращаем пользователя туда, куда он изначально хотел
      navigate(redirect, {
        replace: true,
      });
    } catch (error) {
      if (error.status === 400 || error.status === 404) {
        setError("root", {
          type: "server",
          message: "Invalid email or password",
        });

        return;
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={cls.login}>
      <form onSubmit={handleSubmit(submit)}>
        <div
          className={`${cls.input} ${
            errors.root || errors.email ? cls.error : ""
          }`}
        >
          <span>Email</span>

          <input
            {...register("email", {
              required: "Email is required",
              onChange: () => clearErrors("root"),
            })}
            placeholder="Enter your email"
            autoComplete="username"
          />

          {errors.email && <small>{errors.email.message}</small>}
        </div>

        <div
          className={`${cls.input} ${
            errors.root || errors.password ? cls.error : ""
          }`}
        >
          <span>Password</span>

          <input
            type="password"
            {...register("password", {
              required: "Password is required",
              onChange: () => clearErrors("root"),
            })}
            placeholder="Enter your password"
            autoComplete="current-password"
          />

          {errors.root && <small>{errors.root.message}</small>}

          {errors.password && <small>{errors.password.message}</small>}
        </div>

        <span className={cls.forgot}>Forgot password?</span>

        <button disabled={loading} className={cls.button}>
          {loading ? (
            <Loading size="24px" thickness={4.6} color="#fff" />
          ) : (
            "SIGN IN"
          )}
        </button>
      </form>
    </div>
  );
}
