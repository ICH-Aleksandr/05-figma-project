import Companies from "../companies";
import Categories from "../categories";
import styles from "./styles.module.css";

function Main() {
  return (
    <div className={styles.main}>
      <Companies />
      <Categories />
    </div>
  );
}

export default Main;
