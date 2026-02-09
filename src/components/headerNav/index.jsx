import styles from "./styles.module.css";

const HeaderNav = () => {
  return (
    <nav className={styles.headerNav}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <a href="/">Cooljob</a>
        </div>

        <div className={styles.navLinks}>
          <a href="/jobs" className={styles.navLink}>
            Поиск работы
          </a>
          <a href="/startups" className={styles.navLink}>
            Поиск стартапов
          </a>
        </div>
      </div>
      <div className={styles.authButtons}>
        <a href="/register" className={styles.registerBtn}>
          Регистрация
        </a>
        <a href="/login" className={styles.loginBtn}>
          Вход
        </a>
      </div>
    </nav>
  );
};

export default HeaderNav;
