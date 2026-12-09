export function filterProducts(products, search, category) {
  return products.filter((product) => {
    const matchSearch =
      !search ||
      product.name.toLowerCase().includes(search.trim().toLowerCase());

    const matchCategory =
      !category || category === 'Todas' || product.category === category;

    return matchSearch && matchCategory;
  });
}
