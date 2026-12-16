import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import FormField from '../components/FormField';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (values.password.length < 6) {
      setError('Пароль должен быть не короче 6 символов');
      return;
    }
    try {
      register(values);
      navigate('/account');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="order-page">
      <h1 className="section__title">Регистрация</h1>
      {error && <p className="order-form__error">{error}</p>}
      <form className="order-form" onSubmit={handleSubmit}>
        <FormField label="Имя">
          <input
            className="order-form__input"
            value={values.name}
            onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
          />
        </FormField>
        <FormField label="E-mail">
          <input
            className="order-form__input" type="email"
            value={values.email}
            onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
          />
        </FormField>
        <FormField label="Пароль">
          <input
            className="order-form__input" type="password"
            value={values.password}
            onChange={(e) => setValues((v) => ({ ...v, password: e.target.value }))}
          />
        </FormField>
        <button className="button button--primary" type="submit">Зарегистрироваться</button>
      </form>
      <p>Уже есть аккаунт? <Link to="/login">Войти</Link></p>
    </section>
  );
}