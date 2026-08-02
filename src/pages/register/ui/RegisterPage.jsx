import RegisterForm from "@/features/auth/ui/RegisterForm";
import React from "react";
import cls from "./RegisterPage.module.scss";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const navigate = useNavigate();
  return (
    <div className={cls.main}>
      <div className={cls.window}>
        <div className={cls.switcher}>
          <div className={cls.login} onClick={() => navigate("/login")}>
            LOGIN
          </div>
          <div className={cls.reg}>CREATE ACCOUNT</div>
        </div>
        <div className={cls.text}>Create your account</div>
        <div className={cls.description}>
          Create your account to have access to a personalized experience.
        </div>
        <div className={cls.form}>
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
