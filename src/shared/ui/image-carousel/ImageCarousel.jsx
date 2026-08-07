import { useCallback, useEffect, useMemo, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import cls from "./ImageCarousel.module.scss";
import { useCoarsePointer } from "@/shared/lib/useCoarsePointer";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa";
import { cdn } from "@/shared/lib/image/cdn";
import ImageSkeleton from "../image-skeleton/ImageSkeleton";

export default function ImageCarousel({
  images = [],
  altFallback = "JE CUBE",
  className = "",
  showArrowsOnHover = true,
  resetKey,
}) {
  const apiBaseUrl = import.meta.env.VITE_API_URL;

  const slides = useMemo(() => {
    // если бэк гарантирует порядок — можно без sort
    const safe = [...images].sort((a, b) => {
      if (!!a.isMain !== !!b.isMain) return a.isMain ? -1 : 1;
      return (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
    });

    return safe.map((img) => ({
      id: img.id,
      url: img.url,
    }));
  }, [images, apiBaseUrl]);
  const isCoarsePointer = useCoarsePointer();

  const emblaOptions = useMemo(() => {
    if (isCoarsePointer) {
      return {
        loop: true,
        align: "start",
        watchDrag: true,
        duration: 18,
      };
    }

    return {
      loop: true,
      align: "start",
      dragFree: false,
      watchDrag: true,
      duration: 18,
    };
  }, [isCoarsePointer]);

  const [emblaRef, emblaApi] = useEmblaCarousel(emblaOptions);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;

    const idx = emblaApi.selectedScrollSnap();
    const count = emblaApi.scrollSnapList().length;

    setSelectedIndex(idx);
    setSnapCount(count);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.scrollTo(0, true);
    setSelectedIndex(0);
  }, [emblaApi, resetKey]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  if (!slides.length) {
    return <div className={cls.placeholder}>No image</div>;
  }

  return (
    <div
      className={[
        cls.root,
        showArrowsOnHover ? cls.hoverArrows : "",
        className,
      ].join(" ")}
    >
      <div className={cls.viewport} ref={emblaRef}>
        <div className={cls.container}>
          {slides.map((s) => (
            <div className={cls.slide} key={s.id}>
              <ImageSkeleton
                className={cls.image}
                src={cdn(s.url, 800)}
                srcSet={`
                  ${cdn(s.url, 200)} 200w,
                  ${cdn(s.url, 400)} 400w,
                  ${cdn(s.url, 800)} 800w
                `}
                // src={s.url}
                alt={altFallback}
                loading="eager"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>

      {snapCount > 1 && (
        <div className={cls.progress}>
          <div className={cls.progressTrack}>
            <div
              className={cls.progressThumb}
              style={{
                width: `${100 / snapCount}%`,
                transform: `translate3d(${selectedIndex * 100}%, 0, 0)`,
              }}
            />
          </div>
        </div>
      )}

      {slides.length > 1 && (
        <>
          <div
            type="button"
            className={`${cls.arrow} ${cls.left}`}
            onClick={(e) => {
              e.stopPropagation();
              scrollPrev();
            }}
            aria-label="Previous image"
          >
            <FaChevronLeft />
          </div>
          <div
            type="button"
            className={`${cls.arrow} ${cls.right}`}
            onClick={(e) => {
              e.stopPropagation();
              scrollNext();
            }}
            aria-label="Next image"
          >
            <FaChevronRight />
          </div>
        </>
      )}
    </div>
  );
}
