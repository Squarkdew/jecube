import { getMe } from "@/entities/user/api/getMe";
import { VerifyEmail } from "@/features/auth/api/verify-email";
import { useAuthStore } from "@/features/auth/model/useAuthStore";
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import cls from "./VerifyEmail.module.scss";
import OtpInput from "@/shared/ui/otp-input/ui/OtpInput";

export default function VerifyEmailPage() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState("idle");

  const navigate = useNavigate();
  const location = useLocation();

  const setUser = useAuthStore((state) => state.setUser);

  const email = location.state?.email;

  // Получаем страницу, на которую пользователь хотел попасть
  const params = new URLSearchParams(location.search);
  const redirect = params.get("redirect") || "/";

  const submit = async (value) => {
    if (status === "loading") return;

    setStatus("loading");

    try {
      const res = await VerifyEmail({
        email,
        code: value,
      });

      localStorage.setItem("token", res.accessToken);

      const me = await getMe();

      setUser(me);

      setStatus("success");

      setTimeout(() => {
        navigate(redirect, {
          replace: true,
        });
      }, 500);
    } catch (error) {
      setStatus("error");
    }
  };

  const handleChange = (value) => {
    setCode(value);

    if (status === "error") {
      setStatus("idle");
    }
  };

  return (
    <div className={cls.page}>
      <div className={cls.card}>
        <h1>Verify your email</h1>

        <p className={cls.description}>Enter the 6-digit code we sent to</p>

        <p className={cls.email}>{email}</p>

        <OtpInput
          value={code}
          onChange={handleChange}
          onComplete={submit}
          error={status === "error"}
          success={status === "success"}
          disabled={status === "loading" || status === "success"}
        />

        <div
          className={`${cls.message} ${
            status === "error"
              ? cls.messageError
              : status === "success"
              ? cls.messageSuccess
              : ""
          }`}
        >
          {status === "loading" && "Verifying code..."}

          {status === "error" && "Incorrect code. Please try again."}

          {status === "success" && "Email verified"}
        </div>
      </div>
    </div>
  );
}
