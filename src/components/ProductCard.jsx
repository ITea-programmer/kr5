import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';

export default function ProductCard({ product }) {
  const { add } = useCart();
  const { has, toggle } = useFavorites();
  const favorite = has(product.id);

  return (
    <article className="product-card product-card--featured">
      <img
        className="product-card__image"
        src={`/${product.image}`}
        alt={`Обложка: ${product.title}`}
        loading="lazy"
      />
      <h3 className="product-card__title">{product.title}</h3>
      <p className="product-card__description">{product.author}</p>
      <p className="product-card__price">Цена: {product.price} руб.</p>
      <p className="product-card__stock">
        {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
      </p>
      <div className="product-card__actions">
        <Link className="button product-card__button" to={`/catalog/${product.id}`}>
          Подробнее
        </Link>
        <button
          className="button button--primary product-card__button"
          onClick={() => add(product)}
          disabled={!product.isAvailable}
        >
          В корзину
        </button>
        <button
          className={`button button--secondary product-card__button ${favorite ? 'favorite-active' : ''}`}
          onClick={() => toggle(product.id)}
        >
          {favorite ? '♥ В избранном' : '♡ В избранное'}
        </button>
      </div>
    </article>
  );
}