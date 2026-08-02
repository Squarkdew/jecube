import React, { useEffect, useRef, useState } from "react";
import cls from "./CatalogTypesNav.module.scss";
import { NavLink, useParams } from "react-router-dom";
import { normalizePath } from "@/shared/lib/path/isPathActive";

export default function CatalogTypesNav({ categoryInfo }) {
  const { gender, category, type } = useParams();

  const [indicator, setIndicator] = useState({
    left: 0,
    width: 0,
  });

  const typesRef = useRef(null);

  useEffect(() => {
    const active = typesRef.current?.querySelector(`.${cls.active}`);

    if (active) {
      setIndicator({
        left: active.offsetLeft,
        width: active.offsetWidth,
      });
    }
  }, [type]);
  return (
    <div className={cls.main}>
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
  );
}
