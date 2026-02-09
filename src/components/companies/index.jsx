import styles from "./styles.module.css";
import disney from "../../assets/companiesImg/disney.svg";
import facebook from "../../assets/companiesImg/facebook.svg";
import microsoft from "../../assets/companiesImg/microsoft.svg";
import sony from "../../assets/companiesImg/sony.svg";
import cocaCola from "../../assets/companiesImg/coca-cola.svg";

const COMPANIES = [disney, facebook, microsoft, sony, cocaCola];

function Companies() {
  return (
    <section className={styles.companies}>
      <div className={styles.companiesContainer}>
        <div className={styles.companiesInner}>
          <p className={styles.companiesText}>Помогаем найти работу:</p>
          <ul className={styles.companiesList}>
            {COMPANIES.map((company, index) => (
              <li key={index} className={styles.companiesListItem}>
                <img src={company} alt="Company logo" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Companies;
