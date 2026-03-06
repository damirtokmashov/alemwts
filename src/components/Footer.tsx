import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              Alem<span className={styles.logoAccent}>TL</span>
            </div>
            <p className={styles.brandText}>
              ТОО &laquo;Alem Terminal Logistics&raquo; — прием, хранение и выдача грузов для авиаперевозки по Казахстану.
            </p>
          </div>
          <div>
            <div className={styles.colTitle}>Навигация</div>
            <ul className={styles.colLinks}>
              <li><a href="#services">Услуги</a></li>
              <li><a href="#warehouses">Склады</a></li>
              <li><a href="#tariffs">Тарифы</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#contacts">Контакты</a></li>
            </ul>
          </div>
          <div>
            <div className={styles.colTitle}>Контакты</div>
            <ul className={styles.colLinks}>
              <li><a href="tel:+77122763730">+7 (712) 276-37-30</a></li>
              <li><a href="mailto:infoalem@mail.ru">infoalem@mail.ru</a></li>
              <li><a href="/oferta">Публичная оферта</a></li>
            </ul>
          </div>
        </div>
        <div className={styles.bottom}>
          <span>&copy; {new Date().getFullYear()} ТОО &laquo;Alem Terminal Logistics&raquo;. Все права защищены.</span>
          <span>БИН: 180140009458</span>
        </div>
      </div>
    </footer>
  );
}
