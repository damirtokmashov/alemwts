import styles from './Warehouses.module.css';

const warehouses = [
  {
    city: 'Атырау',
    icon: '📍',
    address: 'Промышленная зона Солтустік, стр. 44',
    area: '2 000 м²',
    hours: 'Пн-Сб 09:00-18:00',
    main: true,
  },
  {
    city: 'Астана',
    icon: '📍',
    address: 'ул. Логистическая, 8',
    area: '1 500 м²',
    hours: 'Пн-Сб 09:00-18:00',
    main: false,
  },
  {
    city: 'Алматы',
    icon: '📍',
    address: 'ул. Складская, 15',
    area: '1 200 м²',
    hours: 'Пн-Сб 09:00-18:00',
    main: false,
  },
  {
    city: 'Актау',
    icon: '📍',
    address: 'мкр. 30, здание 5',
    area: '800 м²',
    hours: 'Пн-Пт 09:00-17:00',
    main: false,
  },
];

export default function Warehouses() {
  return (
    <section className={styles.warehouses} id="warehouses">
      <div className={styles.inner}>
        <div className="section-tag">География</div>
        <h2 className="section-title">Наши склады</h2>
        <p className="section-subtitle">
          Сеть складов в ключевых городах Казахстана для удобного приема и выдачи грузов
        </p>
        <div className={`${styles.grid} reveal`}>
          {warehouses.map((w, i) => (
            <div key={i} className={`${styles.card} ${w.main ? styles.main : ''}`}>
              {w.main && <div className={styles.mainBadge}>Головной</div>}
              <div className={styles.city}>
                <span className={styles.cityIcon}>{w.icon}</span>
                {w.city}
              </div>
              <div className={styles.info}>
                <div className={styles.row}>
                  <span className={styles.rowLabel}>Адрес:</span>
                  <span>{w.address}</span>
                </div>
                <div className={styles.row}>
                  <span className={styles.rowLabel}>Площадь:</span>
                  <span>{w.area}</span>
                </div>
                <div className={styles.row}>
                  <span className={styles.rowLabel}>Режим:</span>
                  <span>{w.hours}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
