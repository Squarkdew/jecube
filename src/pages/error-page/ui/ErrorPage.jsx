import React from "react";
import cls from "./ErrorPage.module.scss";

export default function ErrorPage({ status }) {
  let title = "Something went wrong";
  let subtitle = "Please try again later or go back to the homepage";
  switch (status) {
    case 404:
      title = "Page Not Found";
      subtitle = "You may have entered the wrong address";
      break;
    case 500:
      title = "Server Error";
      subtitle = "Our server needs a little rest(";
      break;
    default:
      title = "An Error Occurred";
      subtitle = "Something went wrong. Please try again";
  }
  return (
    <div className={cls.wrapper}>
      <div className={cls.content}>
        <div className={cls.status}>{status}</div>
        <div className={cls.title}>{title}</div>
        <div className={cls.subtitle}>{subtitle}</div>
      </div>
    </div>
  );
}
