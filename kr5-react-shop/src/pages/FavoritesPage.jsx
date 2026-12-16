import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/productsApi';
import { useFavorites } from '../context/FavoritesContext';
import ProductList from '../components/ProductList';

export default function FavoritesPage() {
  const { ids } = useFavorites();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const favoriteProducts = products.filter((p) => ids.includes(p.id));

  return (
    <section className="section">
      <h1 className="section__title">Избранное</h1>

      {loading && <p>Загрузка...</p>}

      {!loading && favoriteProducts.length === 0 && (
        <p>В избранном пока ничего нет. <Link to="/catalog">Перейти в каталог</Link></p>
      )}

      {!loading && favoriteProducts.length > 0 && (
        <ProductList products={favoriteProducts} />
      )}
    </section>
  );
}