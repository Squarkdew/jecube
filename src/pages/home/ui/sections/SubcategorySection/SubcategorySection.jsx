import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import cls from "./SubcategorySection.module.scss";
import { cdn } from "@/shared/lib/image/cdn";
import { useTranslation } from "react-i18next";

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

const END_TOP = 0.26;

export default function SubcategorySection() {
  const wrapRef = useRef(null);
  const navigate = useNavigate();

  const { t } = useTranslation();

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let raf = null;

    const update = () => {
      raf = null;
      const { top } = el.getBoundingClientRect();
      const vh = window.innerHeight;

      // Ширина и скругление привязаны к скроллу (как у Apple)
      const expand = reduceMotion
        ? 1
        : clamp((vh - top) / (vh * (1 - END_TOP)));
      el.style.setProperty("--expand", expand.toFixed(4));
    };

    const onScroll = () => {
      if (raf === null) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf !== null) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={wrapRef} className={cls.wrap}>
      <div className={cls.card}>
        <img
          src={cdn(
            "https://res.cloudinary.com/dri8oq3st/image/upload/v1789497146/poster_tote2.jpg",
            2560
          )}
          alt="Tote bag"
          className={cls.image}
        />
        <div className={cls.overlay} />

        <div className={cls.content}>
          <span className={cls.eyebrow}>
            {t("subcategory-hero.collection")}
          </span>
          <h2 className={cls.title}>{t("subcategory-hero.shopper")}</h2>
          <p className={cls.text}>{t("subcategory-hero.text")}</p>
          <div className={cls.cta}>
            <button
              type="button"
              className={cls.button}
              onClick={() => navigate("/women/bags/shopper/")}
            >
              {t("subcategory-hero.explore")}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// import React, { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import cls from "./SubcategorySection.module.scss";
// import { cdn } from "@/shared/lib/image/cdn";

// export default function SubcategorySection({ catHeight }) {
//   const pinDuration = 100; // dvh
//   const wrapRef = useRef(null);
//   const stickyRef = useRef(null);
//   const [progress, setProgress] = useState(0);
//   const navigate = useNavigate();

//   useEffect(() => {
//     let raf = null;

//     const calc = () => {
//       raf = null;
//       const el = wrapRef.current;
//       const stickyEl = stickyRef.current;
//       if (!el || !stickyEl) return;

//       const rect = el.getBoundingClientRect();
//       // берём реальную высоту sticky-элемента, а не window.innerHeight отдельно —
//       // так JS всегда синхронен с тем, что реально отрисовал браузер (dvh)
//       const viewportH = stickyEl.offsetHeight;
//       const maxScroll = el.offsetHeight - viewportH;
//       if (maxScroll <= 0) return;

//       const scrolled = -rect.top;
//       const next = Math.min(1, Math.max(0, scrolled / maxScroll));
//       setProgress(next);
//     };

//     const onScroll = () => {
//       if (raf) return;
//       raf = requestAnimationFrame(calc);
//     };

//     calc();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     window.addEventListener("resize", onScroll);

//     // visualViewport точнее отслеживает появление/скрытие адресной строки на iOS/Android
//     if (window.visualViewport) {
//       window.visualViewport.addEventListener("resize", onScroll);
//     }

//     return () => {
//       window.removeEventListener("scroll", onScroll);
//       window.removeEventListener("resize", onScroll);
//       if (window.visualViewport) {
//         window.visualViewport.removeEventListener("resize", onScroll);
//       }
//       if (raf) cancelAnimationFrame(raf);
//     };
//   }, [catHeight]);

//   const imageScale = 1.18 - progress * 0.18;

//   const textRaw = (progress - 0.5) / 0.25;
//   const textProgress = Math.min(1, Math.max(0, textRaw));

//   const driftRaw = (progress - 0.75) / 0.25;
//   const driftProgress = Math.min(1, Math.max(0, driftRaw));

//   const textOpacity = textProgress;
//   const textTranslate = (1 - textProgress) * 40 - driftProgress * 24;

//   return (
//     <div
//       ref={wrapRef}
//       className={cls.pinWrap}
//       style={{
//         marginTop: catHeight ? `-${catHeight}px` : 0,
//         height: catHeight
//           ? `calc(${catHeight}px + ${pinDuration}dvh)`
//           : "200dvh",
//       }}
//     >
//       <div className={cls.sticky} ref={stickyRef}>
//         <div className={cls.subcategory}>
//           <img
//             src={cdn(
//               "https://res.cloudinary.com/dri8oq3st/image/upload/v1789497146/poster_tote2.jpg",
//               2560
//             )}
//             alt="Tote bag"
//             className={cls.image}
//             style={{ transform: `scale(${imageScale})` }}
//           />
//           <div className={cls.overlay} />
//           <div
//             className={cls.content}
//             style={{
//               opacity: textOpacity,
//               transform: `translateY(${textTranslate}px)`,
//             }}
//           >
//             <span className={cls.eyebrow}>THE COLLECTION</span>
//             <h2 className={cls.title}>Shopper Bags</h2>
//             <p className={cls.text}>
//               Made for what matters. Designed for every day.
//             </p>
//             <button
//               className={cls.button}
//               onClick={() => navigate("/women/bags/shopper/")}
//             >
//               Explore Shoppers
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
