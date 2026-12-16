import { useEffect, useState } from 'react';
import { getProducts } from '../api/productsApi';
import { filterAndSortProducts, getCategories } from '../utils/productUtils';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';

export default function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('title-asc');
  const [priceFrom, setPriceFrom] = useState('');
  const [priceTo, setPriceTo] = useState('');

  const load = () => {
    setLoading(true);
    setError(null);
    getProducts()
      .then(setProducts)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const visible = filterAndSortProducts(products, {
    search, category, sort, priceFrom, priceTo,
  });
  const categories = getCategories(products);

  return (
    <>
      <section className="section">
        <h1 className="section__title">Каталог учебников</h1>
        <p className="section__text">
          Учебники по высшей математике для студентов технических специальностей.
          Используйте фильтры, чтобы подобрать литературу по разделу.
        </p>
      </section>

      <section className="catalog-layout">
        <CatalogControls
          search={search} onSearchChange={setSearch}
          categories={categories}
          selectedCategory={category}
          onCategoryChange={setCategory}
          priceFrom={priceFrom} onPriceFromChange={setPriceFrom}
          priceTo={priceTo} onPriceToChange={setPriceTo}
          sort={sort} onSortChange={setSort}
        />

        <section className="catalog-products">
          <h2 className="catalog-products__title">Список учебников</h2>

          {loading && <p>Загрузка...</p>}

          {error && (
            <div className="error">
              <p>{error}</p>
              <button className="button button--primary" onClick={load}>Повторить</button>
            </div>
          )}

          {!loading && !error && visible.length === 0 && (
            <p>Книги не найдены. Попробуйте изменить параметры поиска.</p>
          )}

          {!loading && !error && visible.length > 0 && (
            <ProductList products={visible} />
          )}
        </section>
      </section>
    </>
  );
}