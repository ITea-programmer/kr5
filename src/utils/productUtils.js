export function filterAndSortProducts(products, { search, category, sort, priceFrom, priceTo }) {
  let result = [...products];

  if (search.trim()) {
    const q = search.trim().toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q)
    );
  }

  if (category && category !== 'all') {
    result = result.filter((p) => p.category === category);
  }

  if (priceFrom !== '' && priceFrom != null) {
    result = result.filter((p) => p.price >= Number(priceFrom));
  }
  if (priceTo !== '' && priceTo != null) {
    result = result.filter((p) => p.price <= Number(priceTo));
  }

  switch (sort) {
    case 'price-asc': result.sort((a, b) => a.price - b.price); break;
    case 'price-desc': result.sort((a, b) => b.price - a.price); break;
    case 'title-asc': result.sort((a, b) => a.title.localeCompare(b.title, 'ru')); break;
    case 'title-desc': result.sort((a, b) => b.title.localeCompare(a.title, 'ru')); break;
    default: break;
  }

  return result;
}

export function getCategories(products) {
  return [...new Set(products.map((p) => p.category))];
}