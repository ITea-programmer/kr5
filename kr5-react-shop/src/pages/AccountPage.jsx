import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrdersContext';

export default function AccountPage() {
  const { user, login, logout } = useAuth();
  const { orders } = useOrders();
  const [name, setName] = useState('');

  if (!user) {
    return (
      <section className="section">
        <h1 className="section__title">Личный кабинет</h1>
        <p>Введите имя, чтобы «войти» в личный кабинет (имитация).</p>
        <form
          className="order-form"
          onSubmit={(e) => { e.preventDefault(); if (name.trim()) login(name.trim()); }}
        >
          <div className="order-form__field">
            <label className="order-form__label">Имя</label>
            <input
              className="order-form__input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Например, Мария"
            />
          </div>
          <button className="button button--primary" type="submit">Войти</button>
        </form>
      </section>
    );
  }

  return (
    <section className="section">
      <h1 className="section__title">Личный кабинет</h1>
      <p>Здравствуйте, <strong>{user.name}</strong>!</p>

      <h2 className="section__title">Мои заказы</h2>
      {orders.length === 0 ? (
        <p>Заказов пока нет. <Link to="/catalog">Перейти в каталог</Link></p>
      ) : (
        <div className="orders-list">
          {orders.map((o) => (
            <div className="order-item" key={o.id}>
              <p><strong>Заказ {o.id}</strong> — {o.status}</p>
              <p>Дата: {new Date(o.createdAt).toLocaleString('ru-RU')}</p>
              <p>Сумма: {o.total} ₽</p>
              <ul>
                {o.items.map((i) => (
                  <li key={i.id}>{i.title} × {i.qty}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      <button className="button button--secondary" onClick={logout}>Выйти</button>
    </section>
  );
}