import styles from './Tariffs.module.css';

const tariffs = [
  { city: 'Атырау', receive: '150 ₸/кг', storage: '50 ₸/кг', delivery: '150 ₸/кг', packing: '100 ₸/кг' },
  { city: 'Астана', receive: '180 ₸/кг', storage: '60 ₸/кг', delivery: '180 ₸/кг', packing: '120 ₸/кг' },
  { city: 'Алматы', receive: '170 ₸/кг', storage: '55 ₸/кг', delivery: '170 ₸/кг', packing: '110 ₸/кг' },
  { city: 'Актау', receive: '200 ₸/кг', storage: '70 ₸/кг', delivery: '200 ₸/кг', packing: '130 ₸/кг' },
];

export default function Tariffs() {
  return (
    <section className={styles.tariffs} id="tariffs">
      <div className={styles.inner}>
        <div className="section-tag">Цены</div>
        <h2 className="section-title">Тарифы по городам</h2>
        <p className="section-subtitle">
          Стоимость услуг по приему и выдаче грузов (за 1 кг)
        </p>
        <div className={`${styles.tableWrap} reveal`}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Город</th>
                <th>Прием груза</th>
                <th>Хранение (сутки)</th>
                <th>Выдача груза</th>
                <th>Комплектация</th>
              </tr>
            </thead>
            <tbody>
              {tariffs.map((t, i) => (
                <tr key={i}>
                  <td className={styles.cityCell}>{t.city}</td>
                  <td>{t.receive}</td>
                  <td>{t.storage}</td>
                  <td>{t.delivery}</td>
                  <td>{t.packing}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.note}>
          * Тарифы указаны с учетом НДС. Подробности уточняйте по телефону +7 (712) 276-37-30
        </p>
      </div>
    </section>
  );
}
