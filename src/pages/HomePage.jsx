import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <h1 className="hero__title">ВышRead — учебники по высшей математике</h1>
        <p className="hero__text">
          Классические и современные учебники по математическому анализу,
          линейной алгебре, теории вероятностей и другим разделам высшей
          математики. Доставка по России.
        </p>
        <Link className="button button--primary" to="/catalog">Перейти в каталог</Link>
      </section>

      <section className="section quote-section">
        <div className="quote-card">
          <blockquote className="quote-card__text">
            «Математика — это язык, на котором написана книга природы.»
          </blockquote>
          <footer className="quote-card__author">— Галилео Галилей</footer>
        </div>
      </section>

      <section className="section features-section">
        <h2 className="section__title">Почему выбирают ВышRead</h2>
        <div className="features-grid">
          <article className="feature-card">
            <h3 className="feature-card__title">Классика и современность</h3>
            <p className="feature-card__text">Учебники от Демидовича и Фихтенгольца до современных изданий.</p>
          </article>
          <article className="feature-card">
            <h3 className="feature-card__title">Удобный поиск</h3>
            <p className="feature-card__text">Фильтрация по разделам высшей математики и цене.</p>
          </article>
          <article className="feature-card">
            <h3 className="feature-card__title">Доставка по РФ</h3>
            <p className="feature-card__text">Курьером, почтой или самовывозом из пунктов выдачи.</p>
          </article>
          <article className="feature-card">
            <h3 className="feature-card__title">Помощь студентам</h3>
            <p className="feature-card__text">Подбор литературы под программу вашего вуза и консультации.</p>
          </article>
        </div>
      </section>
    </>
  );
}