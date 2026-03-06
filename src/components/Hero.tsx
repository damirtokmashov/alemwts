'use client';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.overlay} />
      <div className={styles.content}>
        <div className={styles.badge}>Терминальная логистика</div>
        <h1 className={styles.title}>
          Alem Terminal Logistics
        </h1>
        <p className={styles.subtitle}>
          Прием, хранение, комплектация и выдача грузов для авиаперевозки по Казахстану.
          Надежный партнер для вашего бизнеса.
        </p>
        <div className={styles.buttons}>
          <a href="#tariffs" className="btn-primary">Посмотреть тарифы</a>
          <a href="#contacts" className="btn-outline">Оставить заявку</a>
        </div>
        <div className={styles.features}>
          <div className={styles.feature}>
            <span className={styles.featureIcon}>✈</span>
            <span>Авиаперевозки</span>
          </div>
          <div className={styles.feature}>
            <span className={styles.featureIcon}>📦</span>
            <span>Складские услуги</span>
          </div>
          <div className={styles.feature}>
            <span className={styles.featureIcon}>🏢</span>
            <span>4 города КЗ</span>
          </div>
        </div>
      </div>
    </section>
  );
}
