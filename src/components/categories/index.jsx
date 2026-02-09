import styles from "./styles.module.css";
import finances from "../../assets/icons/categoriesIcons/finances.svg";
import logistics from "../../assets/icons/categoriesIcons/logistics.svg";
import design from "../../assets/icons/categoriesIcons/design.svg";
import restaurant from "../../assets/icons/categoriesIcons/restaurant.svg";
import medicine from "../../assets/icons/categoriesIcons/medicine.svg";
import multimedia from "../../assets/icons/categoriesIcons/multimedia.svg";
import support from "../../assets/icons/categoriesIcons/support.svg";
import management from "../../assets/icons/categoriesIcons/management.svg";
import sales from "../../assets/icons/categoriesIcons/sales.svg";
import more from "../../assets/icons/categoriesIcons/more.svg";
import CategoriesList from "../categoriesList";

const CATEGORIES = [
  {
    id: "finance",
    label: "Финансы",
    icon: finances,
  },
  {
    id: "logistics",
    label: "Грузоперевозки",
    icon: logistics,
  },
  {
    id: "design",
    label: "Дизайн",
    icon: design,
  },
  {
    id: "restaurant",
    label: "Ресторанный бизнес",
    icon: restaurant,
  },
  {
    id: "medicine",
    label: "Медицина",
    icon: medicine,
  },
  {
    id: "multimedia",
    label: "Мультимедия",
    icon: multimedia,
  },
  {
    id: "support",
    label: "Служба поддержки",
    icon: support,
  },
  {
    id: "management",
    label: "Менеджмент",
    icon: management,
  },
  {
    id: "sales",
    label: "Продажи",
    icon: sales,
  },
  {
    id: "more",
    label: "Больше категорий",
    icon: more,
  },
];

function Categories() {
  return (
    <section className={styles.categories}>
      <div className={styles.categoriesContainer}>
        <h2 className={styles.categoriesTitle}>Работа по категориям</h2>
        <CategoriesList categories={CATEGORIES} />
      </div>
    </section>
  );
}
export default Categories;
