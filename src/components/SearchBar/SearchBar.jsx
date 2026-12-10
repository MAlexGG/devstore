import React from 'react';
import styles from './SearchBar.module.css';

export default function SearchBar({ value, onChange, placeholder, ariaLabel }) {
  return (
    <form
      role="search"
      className={styles.searchForm}
      onSubmit={(e) => e.preventDefault()}
    >
      <span
        className={styles.searchIcon}
        aria-hidden="true"
      >
        search
      </span>
      <input
        id="search-input-01"
        type="search"
        aria-label={ariaLabel}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={styles.searchInput}
      />
      <button
        type="submit"
        aria-label="Submit search"
        className={styles.submitButton}
      >
        <span className="material-symbols-outlined" aria-hidden="true">
          arrow_forward
        </span>
      </button>
    </form>
  );
}
