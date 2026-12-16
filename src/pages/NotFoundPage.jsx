import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="section">
      <h1 className="section__title">404</h1>
      <p>Страница не найдена.</p>
      <Link className="button button--primary" to="/">На главную</Link>
    </section>
  );
}