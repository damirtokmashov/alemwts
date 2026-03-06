'use client';
import { useState } from 'react';
import styles from './FAQ.module.css';

const faqs = [
  {
    q: 'Какие документы нужны для сдачи груза?',
    a: 'Для сдачи груза на склад необходимо предоставить товаросопроводительные документы (накладная, счет-фактура) и документ, удостоверяющий личность представителя.',
  },
  {
    q: 'Сколько стоит хранение груза?',
    a: 'Первые 3 дня хранение бесплатно. Далее стоимость зависит от города — от 50 до 70 ₸/кг в сутки. Актуальные тарифы указаны в разделе «Тарифы».',
  },
  {
    q: 'Как забрать груз?',
    a: 'Для получения груза необходимо предъявить документ, удостоверяющий личность, и доверенность (если получает представитель). Выдача осуществляется в часы работы склада.',
  },
  {
    q: 'В каких городах есть ваши склады?',
    a: 'Наши склады расположены в Атырау (головной офис), Астане, Алматы и Актау. Адреса и режим работы указаны в разделе «Склады».',
  },
  {
    q: 'Есть ли ограничения по типу грузов?',
    a: 'Мы принимаем большинство видов грузов, разрешенных к авиаперевозке. Опасные, запрещенные и скоропортящиеся грузы принимаются по согласованию. Уточняйте по телефону.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className={styles.faq} id="faq">
      <div className={styles.inner}>
        <div className="section-tag">Вопросы</div>
        <h2 className="section-title">Частые вопросы</h2>
        <p className="section-subtitle">
          Ответы на популярные вопросы о наших услугах
        </p>
        <div className={`${styles.list} reveal`}>
          {faqs.map((f, i) => (
            <div key={i} className={styles.item}>
              <button
                className={styles.question}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                {f.q}
                <span className={`${styles.toggle} ${openIndex === i ? styles.toggleOpen : ''}`}>&#9662;</span>
              </button>
              <div className={`${styles.answer} ${openIndex === i ? styles.answerOpen : ''}`}>
                <p className={styles.answerText}>{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
