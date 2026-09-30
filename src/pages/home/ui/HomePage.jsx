import React, { useLayoutEffect, useRef, useState } from "react";
import HeroSection from "./sections/HeroSection/HeroSection";
import CategoriesSection from "./sections/CategoriesSection/CategoriesSection";
import SubcategorySection from "./sections/SubcategorySection/SubcategorySection";

export default function HomePage() {
  const catRef = useRef(null);
  // const [catHeight, setCatHeight] = useState(0);

  // useLayoutEffect(() => {
  //   if (!catRef.current) return;
  //   const update = () => setCatHeight(catRef.current.offsetHeight);
  //   update();

  //   const ro = new ResizeObserver(update);
  //   ro.observe(catRef.current);
  //   window.addEventListener("resize", update);
  //   return () => {
  //     ro.disconnect();
  //     window.removeEventListener("resize", update);
  //   };
  // }, []);

  return (
    <>
      <HeroSection />
      <CategoriesSection ref={catRef} />
      <SubcategorySection />
    </>
  );
}
