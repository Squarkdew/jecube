import { getCategories } from "@/entities/category/api/category.api";
import CategoriesScreen from "../screens/CategoriesScreen";
import GenderScreen from "../screens/GenderScreen";
import ProductTypesScreen from "../screens/ProductTypesScreen";
import cls from "./MenuContent.module.scss";
import Loading from "@/shared/ui/loading/Loading";
import { useEffect, useState } from "react";
import { ArrowLeft, ChevronLeft, Search } from "lucide-react";
import { useIsMobile } from "@/shared/hooks/useIsMobile";
import BottomInfoScreen from "../screens/BottomInfoScreen";
import { useSearchStore } from "@/features/search/model/useSearchStore";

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

  const toggleSearch = useSearchStore((s) => s.toggle);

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
      {isMobile && (
        <div
          className={`${cls.search} ${open ? cls.open : ""}`}
          onClick={toggleSearch}
        >
          <div className={cls.searchBtn}>
            <div className={cls.searchIcon}>
              <Search size={20} />
            </div>
            <div className={cls.searchText}>Search Bags</div>
          </div>
        </div>
      )}

      <div className={cls.scroll}>
        {!isMain && (
          <div className={`${cls.back} ${!open ? cls.close : ""}`}>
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
            open={open}
            category={category}
            onSelect={openGender}
            isMobile={isMobile}
          />
        )}

        {screen === "types" && (
          <ProductTypesScreen
            open={open}
            category={category}
            gender={gender}
            handleClose={handleClose}
            isMobile={isMobile}
          />
        )}
        <div className={cls.bottomInfo}>
          <BottomInfoScreen
            open={open}
            handleClose={handleClose}
            isMobile={isMobile}
            startIndex={categories.length}
          />
        </div>
      </div>
    </div>
  );
}
