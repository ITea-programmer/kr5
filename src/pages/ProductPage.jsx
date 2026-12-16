import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useReviews } from '../context/ReviewsContext';

export default function ProductPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { add } = useCart();
  const { has, toggle } = useFavorites();
  const { reviewsByProduct, averageRating } = useReviews();

  useEffect(() => {
    setLoading(true);
    setError(null);
    getProductById(productId)
      .then(setProduct)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [productId]);

  if (loading) return <p>Загрузка...</p>;

  if (error) {
    return (
      <section className="section">
        <h1 className="section__title">Товар не найден</h1>
        <p>Возможно, книга была удалена или ссылка неверна.</p>
        <Link className="button button--secondary" to="/catalog">← Вернуться в каталог</Link>
      </section>
    );
  }

  const productReviews = reviewsByProduct(product.id);


  return (
    <>
      <section className="product-detail">
        <article className="product-detail__info">
          <h1 className="section__title">{product.title}</h1>
          <p className="section__text">{product.description}</p>
          <p className="product-detail__price">Цена: {product.price} руб.</p>
          <p>Автор: {product.author}</p>
          <p>Раздел: {product.category}</p>
          <p>Рейтинг: {product.rating}</p>
          <p>Наличие: {product.isAvailable ? 'В наличии' : 'Нет в наличии'}</p>
          <Link className="button button--primary" to="/order">Оформить заказ</Link>
          <button
            className="button button--primary"
            onClick={() => add(product)}
            disabled={!product.isAvailable}
            style={{ marginLeft: '8px' }}
          >
            В корзину
          </button>
          <button
          className="button button--secondary"
          onClick={() => toggle(product.id)}
        >
          {has(product.id) ? '♥ В избранном' : '♡ В избранное'}
        </button>
          <Link className="button button--secondary" to="/catalog" style={{ marginLeft: '8px' }}>
            Вернуться в каталог
          </Link>
        </article>

        <aside className="product-detail__image">
          <img
            className="book-cover-image"
            src={`/${product.image}`}
            alt={`Обложка: ${product.title}`}
          />
        </aside>
      </section>

      <section className="section">
        <h2 className="section__title">Характеристики книги</h2>
        <div className="table-wrapper">
          <table className="product-table">
            <tbody>
              <tr><td>Автор</td><td>{product.author}</td></tr>
              <tr><td>Название</td><td>{product.title}</td></tr>
              <tr><td>Раздел</td><td>{product.category}</td></tr>
              <tr><td>Издательство</td><td>{product.publisher}</td></tr>
              <tr><td>Год издания</td><td>{product.year}</td></tr>
              <tr><td>ISBN</td><td>{product.isbn}</td></tr>
              <tr><td>Страниц</td><td>{product.pages}</td></tr>
              <tr><td>Наличие</td><td>{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="section">
        <h2 className="section__title">Отзывы</h2>
        <p>Средняя оценка: {averageRating(product.id) ?? '—'}</p>
        {productReviews.length === 0 ? (
          <p>Отзывов пока нет. Нажмите на иконку чата в правом нижнем углу, чтобы оставить отзыв.</p>
        ) : (
          <div className="reviews-list">
            {productReviews.map((r) => (
              <div className="review-item" key={r.id}>
                <p><strong>{r.name}</strong> — {r.rating} ★</p>
                <p>{r.text}</p>
                <p className="review-item__date">{new Date(r.createdAt).toLocaleString('ru-RU')}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}