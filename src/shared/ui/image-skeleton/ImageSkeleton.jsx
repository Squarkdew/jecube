import { useState } from "react";
import cls from "./ImageSkeleton.module.scss";

export default function ImageSkeleton({
  src,
  srcSet,
  alt,
  className,
  ...props
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={cls.wrapper}>
      <div className={`${cls.skeleton} ${loaded ? cls.hide : ""}`}>
        <span className={cls.logo}>JE CUBE</span>
      </div>

      <img
        src={src}
        srcSet={srcSet}
        alt={alt}
        className={className}
        onLoad={() => {
          console.log("loaded", src);
          setLoaded(true);
        }}
        {...props}
      />
    </div>
  );
}
