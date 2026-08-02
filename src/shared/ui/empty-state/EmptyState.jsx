import React from "react";
import cls from "./EmptyState.module.scss";

export default function EmptyState({
  title,
  description,
  buttonText,
  onButtonClick,
  icon,
}) {
  return (
    <div className={cls.wrapper}>
      {icon && <div className={cls.icon}>{icon}</div>}

      <h2 className={cls.title}>{title}</h2>

      {description && <p className={cls.description}>{description}</p>}

      {buttonText && (
        <button className={cls.button} onClick={onButtonClick}>
          {buttonText}
        </button>
      )}
    </div>
  );
}
