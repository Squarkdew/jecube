import { getMe } from "@/entities/user/api/getMe";
import { VerifyEmail } from "@/features/auth/api/verify-email";
import { useAuthStore } from "@/features/auth/model/useAuthStore";
import { MuiOtpInput } from "mui-one-time-password-input";
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function VerifyEmailPage() {
  const [code, setCode] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const setUser = useAuthStore((state) => state.setUser);

  const email = location.state.email;

  const submit = async () => {
    const res = await VerifyEmail({
      email,
      code,
    });

    localStorage.setItem("token", res.accessToken);

    const me = await getMe();

    setUser(me);

    navigate("/");
  };
  return (
    <div>
      <MuiOtpInput value={code} onChange={setCode} length={6} />
      <button onClick={submit}>send</button>
    </div>
  );
}
