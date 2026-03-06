'use client';
import { FormEvent, useState } from 'react';
import styles from './ContactForm.module.css';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section className={styles.contacts} id="contacts">
      <div className={styles.inner}>
        <div className="section-tag" style={{ color: 'var(--gold-light)' }}>Связь</div>
        <h2 className={`section-title ${styles.titleWhite}`}>Контакты</h2>
        <p className={`section-subtitle ${styles.subtitleWhite}`}>
          Свяжитесь с нами удобным способом или оставьте заявку
        </p>
        <div className={`${styles.grid} reveal`}>
          <div className={styles.info}>
            <h3>ТОО &laquo;Alem Terminal Logistics&raquo;</h3>
            <div className={styles.infoRow}>
              <div className={styles.infoIcon}>📍</div>
              <div className={styles.infoText}>
                <strong>Юр. адрес</strong>
                060000, г. Атырау, Промышленная зона Солтустік, строение 44
              </div>
            </div>
            <div className={styles.infoRow}>
              <div className={styles.infoIcon}>📞</div>
              <div className={styles.infoText}>
                <strong>Телефон</strong>
                <a href="tel:+77122763730">+7 (712) 276-37-30</a>
              </div>
            </div>
            <div className={styles.infoRow}>
              <div className={styles.infoIcon}>✉️</div>
              <div className={styles.infoText}>
                <strong>Email</strong>
                <a href="mailto:infoalem@mail.ru">infoalem@mail.ru</a>
              </div>
            </div>
            <div className={styles.infoRow}>
              <div className={styles.infoIcon}>🕐</div>
              <div className={styles.infoText}>
                <strong>Режим работы</strong>
                Пн-Сб 09:00-18:00
              </div>
            </div>
            <div className={styles.infoRow}>
              <div className={styles.infoIcon}>🏛</div>
              <div className={styles.infoText}>
                <strong>БИН</strong>
                180140009458
              </div>
            </div>
            <a href="/oferta" className={styles.ofertaLink}>
              📄 Публичная оферта
            </a>
          </div>

          <div className={styles.formCard}>
            <h3>Оставить заявку</h3>
            {submitted ? (
              <p style={{ color: 'var(--gold-light)', textAlign: 'center', padding: '2rem 0' }}>
                ✅ Спасибо! Мы свяжемся с вами в ближайшее время.
              </p>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <input className={styles.input} type="text" placeholder="Ваше имя" required />
                <input className={styles.input} type="tel" placeholder="Телефон" required />
                <input className={styles.input} type="email" placeholder="Email" />
                <select className={styles.select} defaultValue="">
                  <option value="" disabled>Выберите город</option>
                  <option>Атырау</option>
                  <option>Астана</option>
                  <option>Алматы</option>
                  <option>Актау</option>
                </select>
                <textarea className={styles.textarea} placeholder="Описание груза" rows={3} />
                <button type="submit" className={styles.submitBtn}>Отправить заявку →</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
