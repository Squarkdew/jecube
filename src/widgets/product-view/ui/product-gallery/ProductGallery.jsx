import { useEffect, useRef, useState, useCallback } from "react";
import cls from "./ProductGallery.module.scss";
import ImageSkeleton from "@/shared/ui/image-skeleton/ImageSkeleton";
import Skeleton from "@/shared/ui/skeleton/Skeleton";
import AddToWishlistButton from "@/features/add-to-wishlist/ui/AddToWishlistButton";
import { useIsMobile } from "@/shared/hooks/useIsMobile";

export default function ProductGallery({ selectedVariant, loading, isOpen }) {
  const isMobile = useIsMobile();
  const [activeIndex, setActiveIndex] = useState(0);
  const imageRefs = useRef([]);
  const images = selectedVariant?.images || [];

  // сброс активной точки при смене варианта товара
  useEffect(() => {
    setActiveIndex(0);
  }, [selectedVariant?.id]);

  useEffect(() => {
    if (loading || !images.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index);
            setActiveIndex(index);
          }
        });
      },
      { threshold: 0.6 } // фото считается "активным" когда видно на 60%+
    );

    imageRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [loading, images.length, selectedVariant?.id]);

  const scrollToImage = useCallback((index) => {
    imageRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, []);

  return (
    <div className={cls.gallery}>
      {loading ? (
        <div className={cls.image}>
          <Skeleton />
        </div>
      ) : (
        <div className={cls.imagesSection}>
          {isMobile ? (
            <div className={`${cls.wishlistButton} ${!isOpen ? cls.open : ""}`}>
              <AddToWishlistButton variantId={selectedVariant?.id} size={28} />
            </div>
          ) : null}
          {images.length > 1 && (
            <div className={cls.dots}>
              {images.map((image, index) => (
                <div
                  key={image.id}
                  className={cls.dotSpace}
                  onClick={() => scrollToImage(index)}
                >
                  <button
                    type="button"
                    className={`${cls.dot} ${
                      index === activeIndex ? cls.dotActive : ""
                    }`}
                    aria-label={`Фото ${index + 1}`}
                  />
                </div>
              ))}
            </div>
          )}
          <div className={cls.images}>
            {images.map((image, index) => (
              <div
                className={cls.image}
                key={image.id}
                data-index={index}
                ref={(el) => (imageRefs.current[index] = el)}
              >
                <ImageSkeleton url={image.url} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
