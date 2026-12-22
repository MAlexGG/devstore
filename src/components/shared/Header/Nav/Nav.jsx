import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Nav.module.css';

export default function Nav({ variant = 'home' }) {
  if (variant === 'login') {
    return (
      <>
        <Link
          to="/"
          className={styles.backLink}
          aria-label="Back to catalog"
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            arrow_back
          </span>
          <span className={styles.backLinkText}>Back to catalog</span>
        </Link>
        <div className={styles.headerBrand}>
          <span className={styles.logoIcon} aria-hidden="true">
            <span className="material-symbols-outlined">eco</span>
          </span>
          <span className={styles.brandName}>Moss &amp; Oak</span>
        </div>
      </>
    );
  }

  return (
    <>
      <Link
        to="/"
        className={styles.logoLink}
        aria-label="Moss & Oak home"
      >
        <span className={styles.logoIcon}>
          <span className="material-symbols-outlined" aria-hidden="true">
            eco
          </span>
        </span>
        <span className={styles.logoText}>
          <span className={styles.brandName}>Moss &amp; Oak</span>
          <span className={styles.brandSubtitle}>Second-Hand Goods</span>
        </span>
      </Link>
      <Link
        to="/login"
        aria-label="Sign in to your profile"
        className={styles.signInLink}
      >
        <div className={styles.avatarWrapper}>
          <img
            src="/images/products/oak-dining-chair.jpg"
            alt="Profile avatar"
            className={styles.avatarImage}
          />
        </div>
        <span className={styles.signInText}>Sign in</span>
      </Link>
    </>
  );
}
