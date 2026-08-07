import React, { useState } from "react";
import cls from "./ImageSkeleton.module.scss";
import { Skeleton } from "@mui/material";

export default function ImageSkeleton(props) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={cls.wrapper}>
      {!loaded ? (
        <div className={cls.loader}>
          <h1 className={cls.logo}>JE CUBE</h1>
        </div>
      ) : (
        <img
          {...props}
          className={props.className ?? ""}
          onLoad={() => setLoaded(true)}
        />
      )}
    </div>
  );
}
