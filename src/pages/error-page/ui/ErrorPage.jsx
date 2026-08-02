import React from "react";
import cls from "./ErrorPage.module.scss";

export default function ErrorPage({ status }) {
  let title = "Что-то пошло не так";
  let subtitle = "Попробуйте позже или вернитесь на главную";

  switch (status) {
    case 404:
      title = "Страница не найдена";
      subtitle = "Возможно вы ошиблись в адресе";
      break;
    case 500:
      title = "Ошибка сервера";
      subtitle = "Наш сервер устал(";
      break;

    default:
      title = "Произошла ошибка";
      subtitle = "Что-то пошло не так. Попробуйте ещё раз";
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
