import React from "react";
import cls from "./Loading.module.scss";
import { CircularProgress } from "@mui/material";

export default function Loading({
  size = "60px",
  color = "#000",
  thickness = 4.2,
}) {
  return (
    <div className={cls.wrapper}>
      <CircularProgress
        size={size}
        thickness={thickness}
        sx={{ color: color }}
      />
    </div>
  );
}
