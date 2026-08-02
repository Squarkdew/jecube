import cls from "./NavigationMenu.module.scss";

import { useMenuNavigation } from "../../model/useNavigation";
import MenuHeader from "../MenuHeader/MenuHeader";
import MenuContent from "../MenuContent/MenuContent";

export default function NavigationMenu({ open, onClose }) {
  const navigation = useMenuNavigation();

  const handleClose = () => {
    navigation.reset();
    onClose();
  };

  return (
    <>
      <div
        className={`${cls.overlay} ${open ? cls.active : ""}`}
        onClick={handleClose}
      />

      <aside className={`${cls.menu} ${open ? cls.open : ""}`}>
        <MenuHeader navigation={navigation} onClose={handleClose} />

        <MenuContent
          navigation={navigation}
          open={open}
          onClose={handleClose}
        />
      </aside>
    </>
  );
}
