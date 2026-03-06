import styles from './Services.module.css';

const services = [
  {
    icon: '📦',
    title: 'Прием грузов',
    text: 'Оперативная приемка грузов на складах с полным документальным оформлением и проверкой.',
  },
  {
    icon: '🏢',
    title: 'Хранение',
    text: 'Безопасное хранение на оборудованных складах с соблюдением всех требований к грузам.',
  },
  {
    icon: '🔄',
    title: 'Комплектация',
    text: 'Сортировка, маркировка и комплектация грузов для отправки по направлениям.',
  },
  {
    icon: '✈️',
    title: 'Выдача грузов',
    text: 'Выдача грузов получателям после авиаперевозки в кратчайшие сроки.',
  },
];

export default function Services() {
  return (
    <section className={styles.services} id="services">
      <div className={styles.inner}>
        <div className="section-tag">Что мы делаем</div>
        <h2 className="section-title">Наши услуги</h2>
        <p className="section-subtitle">
          Полный цикл складских и логистических услуг для авиаперевозки грузов
        </p>
        <div className={`${styles.grid} reveal`}>
          {services.map((s, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.icon}><span>{s.icon}</span></div>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.cardText}>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
