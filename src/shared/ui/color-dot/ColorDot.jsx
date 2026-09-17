import { getColorBackground } from "@/shared/lib/color/getColorBackground";
import cls from "./ColorDot.module.scss";
export default function ColorDot({ colors }) {
  return (
    <div
      className={cls.dot}
      style={{ background: getColorBackground(colors) }}
    ></div>
  );
}
