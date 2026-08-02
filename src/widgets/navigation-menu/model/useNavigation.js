import { useState } from "react";

export function useMenuNavigation() {
  const [screen, setScreen] = useState("categories");

  const [category, setCategory] = useState(null);

  const [gender, setGender] = useState(null);

  const openCategory = (category) => {
    setCategory(category);
    setScreen("gender");
  };

  const openGender = (gender) => {
    setGender(gender);
    setScreen("types");
  };

  const back = () => {
    if (screen === "types") {
      setGender(null);
      setScreen("gender");
      return;
    }

    if (screen === "gender") {
      setCategory(null);
      setScreen("categories");
    }
  };

  const reset = () => {
    setCategory(null);
    setGender(null);
    setScreen("categories");
  };

  return {
    screen,
    category,
    gender,
    openCategory,
    openGender,
    back,
    reset,
  };
}
