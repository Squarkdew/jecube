import LoginForm from "@/features/auth/ui/LoginForm";
import React from "react";
import cls from "./LoginPage.module.scss";
import { useNavigate } from "react-router-dom";
import { BookText, Heart, Mails } from "lucide-react";

export default function LoginPage() {
  const navigate = useNavigate();
  return (
    <div className={cls.main}>
      <div className={cls.left}>
        <div className={cls.switcher}>
          <div className={cls.login}>LOGIN</div>
          <div className={cls.reg} onClick={() => navigate("/register")}>
            CREATE ACCOUNT
          </div>
        </div>
        <div className={cls.text}>Welcome back</div>
        <div className={cls.description}>Sign in to continue to Jecube</div>
        <div className={cls.form}>
          <LoginForm />
        </div>
      </div>
      <div className={cls.right}>
        <div className={cls.container}>
          <div className={cls.title}>
            What you will find in your je cube account
          </div>
          <div className={cls.list}>
            <div className={cls.text}>
              <div>
                <BookText />
              </div>
              <span>Manage your personal information.</span>
            </div>
            <div className={cls.text}>
              <div>
                <Mails />
              </div>
              <span>Receive emails from JE CUBE.</span>
            </div>
            <div className={cls.text}>
              <div>
                <Heart />
              </div>
              <span>Create your wishlist, browse looks, and share.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
