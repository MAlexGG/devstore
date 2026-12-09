import React from 'react';
import styles from './SearchBar.module.css';

export default function SearchBar({ value, onChange }) {
  return (
    <div className={styles.wrapper}>
      <label htmlFor="search-input" className={styles.label}>
        Buscar productos
      </label>
      <input
        id="search-input"
        type="text"
        className={styles.input}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Buscar por nombre..."
      />
    </div>
  );
}
