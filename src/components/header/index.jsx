import { useState } from "react";
import styles from "./styles.module.css";

const Header = () => {
  const [jobInput, setJobInput] = useState("");
  const [locationInput, setLocationInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Поиск:", { job: jobInput, location: locationInput });
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <h1 className={styles.title}>
          Один клик
          <br />и работа в кармане
        </h1>

        <form className={styles.searchForm} onSubmit={handleSubmit}>
          <div className={styles.searchContainer}>
            <div className={styles.inputWrapper}>
              <svg
                className={styles.icon}
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M17.5 17.5L13.875 13.875M15.8333 9.16667C15.8333 12.8486 12.8486 15.8333 9.16667 15.8333C5.48477 15.8333 2.5 12.8486 2.5 9.16667C2.5 5.48477 5.48477 2.5 9.16667 2.5C12.8486 2.5 15.8333 5.48477 15.8333 9.16667Z"
                  stroke="#6B7280"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <input
                type="text"
                placeholder="Должность или компания"
                className={styles.searchInput}
                value={jobInput}
                onChange={(e) => setJobInput(e.target.value)}
              />
            </div>

            <div className={styles.divider}></div>

            <div className={styles.inputWrapper}>
              <svg
                className={styles.icon}
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M10 10.625C11.0355 10.625 11.875 9.78553 11.875 8.75C11.875 7.71447 11.0355 6.875 10 6.875C8.96447 6.875 8.125 7.71447 8.125 8.75C8.125 9.78553 8.96447 10.625 10 10.625Z"
                  stroke="#6B7280"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 1.875C8.17727 1.875 6.42979 2.59933 5.14515 3.88398C3.8605 5.16863 3.13617 6.9161 3.13617 8.73883C3.13617 10.0814 3.44367 10.9814 4.375 12.1876L10 18.7501L15.625 12.1876C16.5563 10.9814 16.8638 10.0814 16.8638 8.73883C16.8638 6.9161 16.1395 5.16863 14.8549 3.88398C13.5702 2.59933 11.8227 1.875 10 1.875Z"
                  stroke="#6B7280"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <input
                type="text"
                placeholder="Город, Страна"
                className={styles.searchInput}
                value={locationInput}
                onChange={(e) => setLocationInput(e.target.value)}
              />
            </div>

            <button type="submit" className={styles.searchButton}>
              Поиск
            </button>
          </div>
        </form>
      </div>

      <div className={styles.backgroundDecoration}></div>
    </header>
  );
};

export default Header;
