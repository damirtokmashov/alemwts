import styles from './Stats.module.css';

export default function Stats() {
  const stats = [
    { number: '4+', label: 'Города присутствия' },
    { number: '5 000', label: 'м² складских площадей' },
    { number: '24/7', label: 'Поддержка клиентов' },
    { number: '99%', label: 'Сохранность грузов' },
  ];

  return (
    <section className={styles.stats}>
      <div className={styles.inner}>
        {stats.map((s, i) => (
          <div key={i} className={styles.item}>
            <div className={styles.number}>{s.number}</div>
            <div className={styles.label}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
