import HeaderNav from "../headerNav";
import Header from "../header";
import styles from "./styles.module.css";

const HeaderSection = () => {
  return (
    <div className={styles.headerSection}>
      <HeaderNav />
      <Header />
    </div>
  );
};

export default HeaderSection;
