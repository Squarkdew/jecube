import { useState } from "react";
import cls from "./ImageSkeleton.module.scss";
import { cdn } from "@/shared/lib/image/cdn";

export default function ImageSkeleton({
  url,
  alt = "JE CUBE",
  className,
  ...props
}) {
  const [loaded, setLoaded] = useState(() => {
    const img = new Image();
    img.src = cdn(url, 1000);

    return img.complete;
  });

  return (
    <div className={cls.wrapper}>
      {!loaded && (
        <div className={cls.skeleton}>
          <span className={cls.logo}>JE CUBE</span>
        </div>
      )}

      <img
        src={cdn(url, 1000)}
        srcSet={`
            ${cdn(url, 200)} 200w,
            ${cdn(url, 400)} 400w,
            ${cdn(url, 800)} 800w,
            ${cdn(url, 1200)} 1200w,
            ${cdn(url, 1600)} 1600w
                `}
        alt={alt}
        className={className}
        onLoad={() => {
          setLoaded(true);
        }}
        {...props}
      />
    </div>
  );
}
