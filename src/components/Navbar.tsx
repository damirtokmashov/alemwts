'use client';
import { useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <a href="#home" className={styles.logo}>
          <div className={styles.logoIcon}>AT</div>
          Alem<span className={styles.logoAccent}>TL</span>
        </a>

        <button
          className={`${styles.burger} ${open ? styles.burgerActive : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Меню"
        >
          <span /><span /><span />
        </button>

        <ul className={`${styles.links} ${open ? styles.linksOpen : ''}`}>
          <li><a href="#services" onClick={() => setOpen(false)}>Услуги</a></li>
          <li><a href="#warehouses" onClick={() => setOpen(false)}>Склады</a></li>
          <li><a href="#tariffs" onClick={() => setOpen(false)}>Тарифы</a></li>
          <li><a href="#faq" onClick={() => setOpen(false)}>FAQ</a></li>
          <li><a href="#contacts" onClick={() => setOpen(false)}>Контакты</a></li>
          <li><a href="#contacts" className={styles.cta} onClick={() => setOpen(false)}>Оставить заявку</a></li>
        </ul>
      </div>
    </header>
  );
}
