import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { items, remove, updateQty, clear, total } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <section className="section">
        <h1 className="section__title">Корзина</h1>
        <p>Корзина пуста.</p>
        <Link className="button button--primary" to="/catalog">Перейти в каталог</Link>
      </section>
    );
  }

  return (
    <section className="section">
      <h1 className="section__title">Корзина</h1>

      <div className="cart-list">
        {items.map((i) => (
          <div className="cart-item" key={i.id}>
            <img className="cart-item__image" src={`/${i.image}`} alt={i.title} />
            <div className="cart-item__info">
              <Link to={`/catalog/${i.id}`} className="cart-item__title">{i.title}</Link>
              <p className="cart-item__author">{i.author}</p>
              <p className="cart-item__price">{i.price} ₽</p>
            </div>
            <div className="cart-item__controls">
              <button onClick={() => updateQty(i.id, i.qty - 1)}>−</button>
              <span>{i.qty}</span>
              <button onClick={() => updateQty(i.id, i.qty + 1)}>+</button>
            </div>
            <p className="cart-item__sum">{i.price * i.qty} ₽</p>
            <button className="cart-item__remove" onClick={() => remove(i.id)} aria-label="Удалить">×</button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <p className="cart-summary__total">Итого: <strong>{total} ₽</strong></p>
        <div className="cart-summary__actions">
          <button className="button button--secondary" onClick={clear}>Очистить корзину</button>
          <button className="button button--primary" onClick={() => navigate('/order', { state: { fromCart: true } })}>
            Оформить заказ
          </button>
        </div>
      </div>
    </section>
  );
}