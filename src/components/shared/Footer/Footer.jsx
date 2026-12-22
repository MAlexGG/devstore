import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerGrid}>
          <div className={styles.footerBrand}>
            <span className={styles.footerBrandName}>Moss &amp; Oak</span>
            <p className={styles.footerBrandText}>
              Curated second-hand goods selected for longevity, natural materials, and timeless utility.
            </p>
          </div>

          <div className={styles.footerContact}>
            <h2 className={styles.footerHeading}>Contact</h2>
            <ul className={styles.footerList}>
              <li>
                <a href="mailto:hello@mossandoak.shop" className={styles.footerLink}>
                  hello@mossandoak.shop
                </a>
              </li>
              <li>+1 (503) 555-0148</li>
              <li>742 Alder Grove Way, Portland, OR</li>
            </ul>
          </div>

          <div className={styles.footerLegal}>
            <h2 className={styles.footerHeading}>Legal Terms</h2>
            <ul className={styles.footerList}>
              <li>
                <a href="#terms" className={styles.footerLink}>Terms of Service</a>
              </li>
              <li>
                <a href="#privacy" className={styles.footerLink}>Privacy Policy</a>
              </li>
              <li>
                <a href="#accessibility" className={styles.footerLink}>
                  WCAG AA Accessibility Statement
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <div className={styles.footerBottomInner}>
            <p className={styles.footerCopyright}>
              © 2026 Moss &amp; Oak Marketplace. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
