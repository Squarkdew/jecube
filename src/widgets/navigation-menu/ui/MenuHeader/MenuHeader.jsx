import { X, ArrowLeft } from "lucide-react";
import cls from "./MenuHeader.module.scss";

export default function MenuHeader({ handleClose }) {
  return (
    <div className={cls.header}>
      <button className={cls.button} onClick={handleClose}>
        <X strokeWidth={1.2} />

        <span>Close</span>
      </button>
    </div>
  );
}
