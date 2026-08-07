import { getCategories } from "@/entities/category/model/category.api";
import CategoriesScreen from "../screens/CategoriesScreen";
import GenderScreen from "../screens/GenderScreen";
import ProductTypesScreen from "../screens/ProductTypesScreen";
import cls from "./MenuContent.module.scss";
import Loading from "@/shared/ui/loading/Loading";
import { useEffect, useState } from "react";
import { ArrowLeft, ChevronLeft } from "lucide-react";
import { useIsMobile } from "@/shared/hooks/useIsMobile";

export default function MenuContent({ navigation, open, handleClose }) {
  const {
    screen,
    category,
    gender,

    openCategory,
    openGender,
    back,
  } = navigation;

  const isMain = screen === "categories";

  const isMobile = useIsMobile();
  console.log(isMobile);

  const getTitle = () => {
    if (screen === "gender") {
      return category?.name;
    }

    if (screen === "types") {
      return gender;
    }

    return "";
  };

  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchCategories() {
      try {
        setLoading(true);

        const res = await getCategories();

        setCategories(res);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    fetchCategories();
  }, []);

  const title = getTitle();

  if (error) {
    return <div className={cls.error}>Error</div>;
  }

  if (loading) {
    return <Loading size="30px" />;
  }

  return (
    <div className={cls.content}>
      {!isMain && (
        <div className={cls.back}>
          <button className={cls.button} onClick={back}>
            <ChevronLeft strokeWidth={1.5} />

            <span key={title}>{title}</span>
          </button>
        </div>
      )}

      {screen === "categories" && (
        <CategoriesScreen
          open={open}
          onSelect={openCategory}
          categories={categories}
          isMobile={isMobile}
        />
      )}

      {screen === "gender" && (
        <GenderScreen
          category={category}
          onSelect={openGender}
          isMobile={isMobile}
        />
      )}

      {screen === "types" && (
        <ProductTypesScreen
          category={category}
          gender={gender}
          handleClose={handleClose}
          isMobile={isMobile}
        />
      )}
    </div>
  );
}
