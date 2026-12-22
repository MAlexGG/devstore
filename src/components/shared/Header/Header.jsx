import React from 'react';
import { Link } from 'react-router-dom';
import Nav from './Nav/Nav';
import styles from './Header.module.css';

export default function Header({ variant = 'home' }) {
  return (
    <header className={styles.header}>
      <div className={`${styles.container} ${styles.headerContainer}`}>
        <Nav variant={variant} />
      </div>
    </header>
  );
}
