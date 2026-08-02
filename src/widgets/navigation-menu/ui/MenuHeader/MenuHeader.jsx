import { X, ArrowLeft } from "lucide-react";
import cls from "./MenuHeader.module.scss";

export default function MenuHeader({ navigation, onClose }) {
  return (
    <div className={cls.header}>
      <button className={cls.button} onClick={onClose}>
        <X strokeWidth={1.2} />

        <span>Close</span>
      </button>
    </div>
  );
}
