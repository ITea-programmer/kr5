import { useState } from 'react';
import { useReviews } from '../context/ReviewsContext';
import { useLocation } from 'react-router-dom';

export default function FeedbackMaster() {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState({ name: '', rating: 5, text: '' });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const { addReview } = useReviews();
  const location = useLocation();

  const match = location.pathname.match(/^\/catalog\/(.+)$/);
  const productId = match ? match[1] : null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!values.name.trim()) errs.name = 'Введите имя';
    if (!values.text.trim() || values.text.trim().length < 10) {
      errs.text = 'Отзыв должен быть не короче 10 символов';
    }
    setErrors(errs);
    if (Object.keys(errs).length) return;

    addReview({
      productId: productId || 'general',
      productTitle: productId || 'Общий отзыв',
      name: values.name.trim(),
      rating: values.rating,
      text: values.text.trim(),
    });

    setSuccess(true);
    setValues({ name: '', rating: 5, text: '' });
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <>
      <button
        className="feedback-master"
        onClick={() => setOpen(true)}
        aria-label="Написать отзыв"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </button>

      {open && (
        <div className="feedback-modal" role="dialog" aria-modal="true">
          <div className="feedback-modal__content">
            <button
              className="feedback-modal__close"
              onClick={() => setOpen(false)}
              aria-label="Закрыть"
            >×</button>

            <h2 className="section__title">Отзыв о книге</h2>

            {success && <p className="success-message">Спасибо! Отзыв добавлен.</p>}

            <form className="order-form" onSubmit={handleSubmit} noValidate>
              <div className="order-form__field">
                <label className="order-form__label">Имя</label>
                <input
                  className="order-form__input"
                  value={values.name}
                  onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                />
                {errors.name && <span className="order-form__error">{errors.name}</span>}
              </div>

              <div className="order-form__field">
                <label className="order-form__label">Оценка</label>
                <select
                  className="order-form__select"
                  value={values.rating}
                  onChange={(e) => setValues((v) => ({ ...v, rating: Number(e.target.value) }))}
                >
                  <option value={5}>5 — отлично</option>
                  <option value={4}>4 — хорошо</option>
                  <option value={3}>3 — нормально</option>
                  <option value={2}>2 — слабо</option>
                  <option value={1}>1 — плохо</option>
                </select>
              </div>

              <div className="order-form__field">
                <label className="order-form__label">Текст отзыва</label>
                <textarea
                  className="order-form__textarea"
                  rows="4"
                  value={values.text}
                  onChange={(e) => setValues((v) => ({ ...v, text: e.target.value }))}
                />
                {errors.text && <span className="order-form__error">{errors.text}</span>}
              </div>

              <div className="order-form__actions">
                <button className="button button--primary" type="submit">Отправить</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}