import React, { useState } from 'react';
import SearchBar from '../../components/SearchBar/SearchBar';
import CategoryFilter from '../../components/CategoryFilter/CategoryFilter';
import ProductList from '../../components/ProductList/ProductList';
import { filterProducts } from '../../utils/filterProducts';
import products from '../../../assets/data.json';
import styles from './Home.module.css';

export default function Home() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = Array.from(
    new Set(products.map((product) => product.category).filter(Boolean))
  );

  const filteredProducts = filterProducts(products, search, category);

  return (
    <>
      <a href="#main-content" className={styles.skipLink}>
        Skip to content
      </a>
      <main id="main-content" className={styles.page}>
      <h1 className={styles.title}>DevStore</h1>

      <section className={styles.filters}>
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter value={category} onChange={setCategory} categories={categories} />
      </section>

      {filteredProducts.length === 0 ? (
        <p className={styles.emptyMessage}>No products found</p>
      ) : (
        <ProductList products={filteredProducts} />
      )}
    </main>
    </>
  );
}
