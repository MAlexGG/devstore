import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import styles from './Layout.module.css';

export default function Layout({ children, showFooter = true, variant = 'home' }) {
  return (
    <div className={styles.body}>
      <Header variant={variant} />
      <main id="main-content" className={styles.main}>
        {children}
      </main>
      {showFooter && <Footer />}
    </div>
  );
}
