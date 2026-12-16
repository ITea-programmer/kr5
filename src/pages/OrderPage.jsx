import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProducts } from '../api/productsApi';
import { validateOrderForm } from '../utils/formValidation';
import FormField from '../components/FormField';
import { useOrders } from '../context/OrdersContext';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const STORAGE_KEY = 'kr5-order-draft';

const initialValues = {
  name: '', email: '', phone: '',
  book: '', count: 1, delivery: '',
  address: '', comment: '', consent: false,
};

export default function OrderPage() {
  const [products, setProducts] = useState([]);
  const [values, setValues] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || initialValues; }
    catch { return initialValues; }
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const { addOrder } = useOrders();
  const { user } = useAuth();
  const { items, clear } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    getProducts().then(setProducts).catch(() => {});
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
  }, [values]);

  const handleChange = (field, value) => {
    setValues((v) => ({ ...v, [field]: value }));
    setSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validateOrderForm(values);
    setErrors(errs);
    if (Object.keys(errs).length !== 0) return;

    const selected = products.find((p) => p.id === values.book);
    const orderItems = items.length > 0
      ? items
      : [{
          id: values.book,
          title: selected?.title || '',
          price: selected?.price || 0,
          qty: Number(values.count) || 1,
        }];
    const orderTotal = orderItems.reduce((s, i) => s + i.price * i.qty, 0);

    addOrder({
      userEmail: user?.email || values.email,
      customerName: values.name,
      phone: values.phone,
      delivery: values.delivery,
      address: values.address,
      comment: values.comment,
      items: orderItems,
      total: orderTotal,
    });

    clear();
    localStorage.removeItem(STORAGE_KEY);
    setValues(initialValues);
    setSuccess(true);
    setTimeout(() => navigate('/account'), 1500);
  };

  return (
    <section className="order-page">
      <h1 className="section__title">Оформление заказа</h1>

      {success && (
        <p className="success-message">
          Заказ успешно оформлен! Переходим в личный кабинет...
        </p>
      )}

      <form className="order-form" onSubmit={handleSubmit} noValidate>
        <FormField label="ФИО" error={errors.name}>
          <input
            className="order-form__input"
            value={values.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Иванов Иван Иванович"
          />
        </FormField>

        <FormField label="E-mail" error={errors.email}>
          <input
            className="order-form__input"
            type="email"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="example@mail.ru"
          />
        </FormField>

        <FormField label="Телефон" error={errors.phone}>
          <input
            className="order-form__input"
            value={values.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+7 (900) 000-00-00"
          />
        </FormField>

        <FormField label="Книга" error={errors.book}>
          <select
            className="order-form__select"
            value={values.book}
            onChange={(e) => handleChange('book', e.target.value)}
          >
            <option value="">Выберите книгу</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>{p.title} — {p.price} ₽</option>
            ))}
          </select>
        </FormField>

        <FormField label="Количество">
          <input
            className="order-form__input"
            type="number" min="1" max="10"
            value={values.count}
            onChange={(e) => handleChange('count', e.target.value)}
          />
        </FormField>

        <FormField label="Способ доставки" error={errors.delivery}>
          <select
            className="order-form__select"
            value={values.delivery}
            onChange={(e) => handleChange('delivery', e.target.value)}
          >
            <option value="">Выберите способ</option>
            <option value="pickup">Самовывоз</option>
            <option value="courier">Курьер по Москве</option>
            <option value="post">Почта России</option>
          </select>
        </FormField>

        <FormField label="Адрес доставки" error={errors.address}>
          <input
            className="order-form__input"
            value={values.address}
            onChange={(e) => handleChange('address', e.target.value)}
            placeholder="Город, улица, дом, квартира"
          />
        </FormField>

        <FormField label="Комментарий">
          <textarea
            className="order-form__textarea"
            rows="4"
            value={values.comment}
            onChange={(e) => handleChange('comment', e.target.value)}
          />
        </FormField>

        <FormField error={errors.consent}>
          <label className="order-form__label--checkbox">
            <input
              type="checkbox"
              className="order-form__checkbox"
              checked={values.consent}
              onChange={(e) => handleChange('consent', e.target.checked)}
            />
            Я согласен на обработку персональных данных
          </label>
        </FormField>

        <div className="order-form__actions">
          <button className="button button--primary" type="submit">Отправить заказ</button>
        </div>
      </form>
    </section>
  );
}