import React, { useState } from 'react';
import SearchBar from '../../components/SearchBar/SearchBar';
import CategoryFilter from '../../components/CategoryFilter/CategoryFilter';
import ProductList from '../../components/ProductList/ProductList';
import products from '../../assets/data.json';
import styles from './Home.module.css';

const PAGE_SIZE = 8;

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = products.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = !searchQuery ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const page = Math.min(Math.max(currentPage, 1), totalPages);
  const startIndex = (page - 1) * PAGE_SIZE;
  const visibleItems = filteredProducts.slice(startIndex, startIndex + PAGE_SIZE);
  const total = filteredProducts.length;

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'Furniture', label: 'Furniture' },
    { value: 'Apparel', label: 'Apparel' },
    { value: 'Ceramics & Home', label: 'Ceramics & Home' },
    { value: 'Lighting', label: 'Lighting' },
    { value: 'Collectibles', label: 'Collectibles' },
  ];

  const startNum = total === 0 ? 0 : startIndex + 1;
  const endNum = total === 0 ? 0 : startIndex + visibleItems.length;

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setCurrentPage(1);
  };

  return (
    <div className={styles.body}>
      <a
        href="#main-content"
        className={styles.skipLink}
      >
        Skip to catalog
      </a>

      <header className={styles.header}>
        <div className={`${styles.container} ${styles.headerContainer}`}>
          <a
            href="#"
            className={styles.logoLink}
            aria-label="Moss & Oak home"
          >
            <span className={styles.logoIcon}>
              <span className="material-symbols-outlined" aria-hidden="true">eco</span>
            </span>
            <span className={styles.logoText}>
              <span className={styles.brandName}>Moss &amp; Oak</span>
              <span className={styles.brandSubtitle}>Second-Hand Goods</span>
            </span>
          </a>

          <a
            href="#"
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
          </a>
        </div>
      </header>

      <main id="main-content" className={styles.main}>
        <section
          aria-labelledby="intro-heading"
          className={styles.introSection}
        >
          <div className={styles.container}>
            <div className={styles.introContent}>
              <h1
                id="intro-heading"
                className={styles.introHeading}
              >
                Pre-owned pieces with provenance and craft.
              </h1>
              <p className={styles.introText}>
                Moss &amp; Oak is a curated second-hand e-commerce marketplace giving well-made furniture, garments, ceramics, and everyday objects a lasting second chapter. Every item is inspected for quality and ready for its next home.
              </p>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="catalog-heading"
          className={styles.catalogSection}
        >
          <div className={`${styles.container} ${styles.catalogContainer}`}>
            <div className={styles.catalogHeader}>
              <div>
                <h2 id="catalog-heading" className={styles.catalogTitle}>
                  Curated Catalog
                </h2>
                <p
                  id="results-summary"
                  aria-live="polite"
                  className={styles.resultsSummary}
                >
                  Showing {startNum}–{endNum} of {total} curated items
                </p>
              </div>
            </div>

            <div className={styles.filterBar}>
              <div className={styles.searchField}>
                <label
                  htmlFor="search-input-01"
                  className={styles.searchLabel}
                >
                  Search by name
                </label>
                <SearchBar
                  value={searchQuery}
                  onChange={setSearchQuery}
                  placeholder="Search by item name (e.g. Oak chair, Wool coat)..."
                  ariaLabel="Search products by name"
                />
              </div>

              <div className={styles.categoryField}>
                <CategoryFilter
                  value={selectedCategory}
                  onChange={setSelectedCategory}
                  categories={categories}
                  ariaLabel="Filter products by category"
                />
              </div>
            </div>

            <div
              id="product-grid"
              className={`${styles.productGrid} ${total === 0 ? styles.hidden : ''}`}
            >
              <ProductList products={visibleItems} />
            </div>

            <div
              id="empty-state"
              className={`${styles.emptyState} ${total > 0 ? styles.hidden : ''}`}
            >
              <span className={styles.emptyIcon} aria-hidden="true">
                inventory_2
              </span>
              <h3 className={styles.emptyTitle}>
                No matching items found
              </h3>
              <p className={styles.emptyText}>
                Try clearing your search term or selecting All Categories to browse all 16 pre-owned pieces.
              </p>
              <button
                id="reset-filters-btn"
                type="button"
                className={styles.resetButton}
                onClick={handleResetFilters}
              >
                Reset filters
              </button>
            </div>

            <nav
              aria-label="Catalog pagination"
              id="pagination-nav"
              className={styles.paginationNav}
            >
              <p id="pagination-status" className={styles.paginationStatus}>
                Page {page} of {totalPages}
              </p>
              <div className={styles.paginationControls}>
                <button
                  id="prev-page-btn"
                  type="button"
                  aria-label="Previous page"
                  className={styles.paginationButton}
                  disabled={page === 1}
                  onClick={() => setCurrentPage(page - 1)}
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    chevron_left
                  </span>
                  <span>Previous</span>
                </button>

                <div id="page-numbers" className={styles.pageNumbers}>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      type="button"
                      aria-label={`Page ${p}`}
                      aria-current={page === p ? 'page' : undefined}
                      className={`${styles.pageButton} ${p === page ? styles.pageButtonActive : ''}`}
                      onClick={() => setCurrentPage(p)}
                    >
                      {p}
                    </button>
                  ))}
                </div>

                <button
                  id="next-page-btn"
                  type="button"
                  aria-label="Next page"
                  className={styles.paginationButton}
                  disabled={page === totalPages}
                  onClick={() => setCurrentPage(page + 1)}
                >
                  <span>Next</span>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    chevron_right
                  </span>
                </button>
              </div>
            </nav>
          </div>
        </section>
      </main>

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
    </div>
  );
}
