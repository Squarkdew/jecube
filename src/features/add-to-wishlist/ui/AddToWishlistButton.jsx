import React, { useState } from "react";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";

import cls from "./AddToWishlistButton.module.scss";

import { useAddToWishlist } from "../model/useAddToWishlist";
import { useIsInWishlist } from "@/entities/wishlist/model/useIsInWishlist";
import { useRemoveFromWishlist } from "@/features/remove-from-wishlist/model/useRemoveFromWishlist";

const PARTICLES = [
  { x: -19, y: -24, rotate: -25, delay: 0, type: "line" },
  { x: -4, y: -28, rotate: 25, delay: 15, type: "diamond" },
  { x: 19, y: -22, rotate: 65, delay: 30, type: "line" },
  { x: 25, y: -3, rotate: 105, delay: 10, type: "diamond" },
  { x: 22, y: 19, rotate: 145, delay: 35, type: "line" },
  { x: 5, y: 26, rotate: 185, delay: 20, type: "diamond" },
  { x: -18, y: 22, rotate: 225, delay: 40, type: "line" },
  { x: -27, y: 5, rotate: 265, delay: 5, type: "diamond" },
];

export default function AddToWishlistButton({ variantId, size = 28 }) {
  const removeFromWishlist = useRemoveFromWishlist();
  const addToWishlist = useAddToWishlist();

  const isInWishlist = useIsInWishlist(variantId);

  const [animation, setAnimation] = useState(null);

  const handleClick = (e) => {
    e.stopPropagation();

    if (isInWishlist) {
      setAnimation("remove");
      removeFromWishlist(variantId);

      setTimeout(() => {
        setAnimation(null);
      }, 280);

      return;
    }

    setAnimation("add");
    addToWishlist(variantId);

    setTimeout(() => {
      setAnimation(null);
    }, 650);
  };

  return (
    <button
      type="button"
      className={`${cls.button} ${animation ? cls[animation] : ""}`}
      onClick={handleClick}
      aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
    >
      <span className={cls.heart}>
        {isInWishlist ? (
          <FavoriteRoundedIcon sx={{ fontSize: size }} />
        ) : (
          <FavoriteBorderRoundedIcon sx={{ fontSize: size }} />
        )}
      </span>

      {animation === "add" && (
        <span className={cls.particles}>
          {PARTICLES.map((particle, index) => (
            <span
              key={index}
              className={`${cls.particle} ${cls[particle.type]}`}
              style={{
                "--x": `${particle.x}px`,
                "--y": `${particle.y}px`,
                "--rotate": `${particle.rotate}deg`,
                "--delay": `${particle.delay}ms`,
              }}
            />
          ))}
        </span>
      )}
    </button>
  );
}
