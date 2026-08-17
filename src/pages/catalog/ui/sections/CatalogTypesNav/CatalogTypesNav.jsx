import React, { useEffect, useRef, useState } from "react";
import cls from "./CatalogTypesNav.module.scss";
import { NavLink, useParams } from "react-router-dom";
import { normalizePath } from "@/shared/lib/path/isPathActive";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Skeleton from "@/shared/ui/skeleton/Skeleton";

export default function CatalogTypesNav({ categoryInfo, categoryLoading }) {
  const { gender, category, type } = useParams();

  if (categoryLoading) {
    return (
      <div className={cls.typesSkeleton}>
        <Skeleton />
      </div>
    );
  }

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const [indicator, setIndicator] = useState({
    left: 0,
    width: 0,
  });

  const checkScroll = () => {
    const el = containerRef.current;
    if (!el) return;

    setCanScrollLeft(el.scrollLeft > 5);

    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 5);
  };

  const typesRef = useRef(null);

  const containerRef = useRef(null);

  useEffect(() => {
    const active = typesRef.current?.querySelector(`.${cls.active}`);

    if (active) {
      setIndicator({
        left: active.offsetLeft,
        width: active.offsetWidth,
      });
    }
  }, [type]);

  useEffect(() => {
    const active = typesRef.current?.querySelector(`.${cls.active}`);
    const container = containerRef.current;

    if (!active || !container) return;

    setIndicator({
      left: active.offsetLeft,
      width: active.offsetWidth,
    });

    const scroll =
      active.offsetLeft - container.clientWidth / 2 + active.clientWidth / 2;

    const maxScroll = container.scrollWidth - container.clientWidth;

    container.scrollTo({
      left: Math.max(0, Math.min(scroll, maxScroll)),
      behavior: "smooth",
    });

    checkScroll();
  }, [type, category]);

  const scrollRight = () => {
    const el = containerRef.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    const target = Math.min(el.scrollLeft + 200, maxScroll);

    el.scrollTo({
      left: target,
      behavior: "smooth",
    });
  };

  const scrollLeft = () => {
    const el = containerRef.current;
    if (!el) return;

    const target = Math.max(el.scrollLeft - 200, 0);

    el.scrollTo({
      left: target,
      behavior: "smooth",
    });
  };
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    checkScroll();

    el.addEventListener("scroll", checkScroll);

    window.addEventListener("resize", checkScroll);

    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [categoryInfo]);
  return (
    <div className={cls.main}>
      {canScrollLeft && (
        <button className={cls.leftArrow} onClick={scrollLeft}>
          <ChevronLeft />
        </button>
      )}
      <div className={cls.scroll} ref={containerRef}>
        <div className={cls.types} ref={typesRef}>
          <NavLink
            end
            to={`/${gender}/${category}`}
            className={({ isActive }) => {
              const active =
                normalizePath(window.location.pathname) ===
                normalizePath(`/${gender}/${category}`);

              return active ? `${cls.navlink} ${cls.active}` : cls.navlink;
            }}
          >
            View All
          </NavLink>
          {categoryInfo?.types?.map((el) => {
            return (
              <NavLink
                key={el.id}
                to={`/${gender}/${category}/${el.slug}`}
                className={({ isActive }) =>
                  isActive ? `${cls.navlink} ${cls.active}` : `${cls.navlink}`
                }
              >
                {el.name}
              </NavLink>
            );
          })}
          <span
            className={cls.indicator}
            style={{
              left: indicator.left,
              width: indicator.width,
            }}
          />
        </div>
      </div>
      {canScrollRight && (
        <button className={cls.rightArrow} onClick={scrollRight}>
          <ChevronRight />
        </button>
      )}
    </div>
  );
}
