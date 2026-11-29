import { Link } from "react-router-dom";
import { getLegalPath } from "../../config/legal";
import cls from "./ConsentCheckbox.module.scss";

// Не отмечен по умолчанию. Используйте в регистрации и оформлении заказа.
export function ConsentCheckbox({ checked, onChange, error }) {
  const link = (slug, text) => (
    <Link to={getLegalPath(slug)} target="_blank">
      {text}
    </Link>
  );
  return (
    <div>
      <label className={cls.label}>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span>
          Я принимаю {link("privacy-policy", "политику конфиденциальности")},{" "}
          {link("terms-of-use", "условия использования")} и{" "}
          {link("public-offer", "публичную оферту")} и даю согласие на обработку
          персональных данных
        </span>
      </label>
      {error && <p className={cls.error}>{error}</p>}
    </div>
  );
}
