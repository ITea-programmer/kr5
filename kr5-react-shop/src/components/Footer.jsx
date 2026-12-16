import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__col">
          <Link className="site-header__logo" to="/" aria-label="На главную">
            <img src="/images/vyshread-logo.png" alt="ВышRead" className="site-header__logo-img" />
          </Link>
          <p className="site-footer__desc">
            Интернет-магазин классических и современных учебников по высшей математике. Доставка по всей России.
          </p>
        </div>

        <div className="site-footer__col">
          <h3 className="site-footer__heading">Разделы</h3>
          <ul className="site-footer__nav">
            <li><Link to="/">Главная</Link></li>
            <li><Link to="/catalog">Каталог</Link></li>
            <li><Link to="/order">Оформить заказ</Link></li>
          </ul>
        </div>

        <div className="site-footer__col">
          <h3 className="site-footer__heading">Контакты</h3>
          <p className="site-footer__contact-item">
            <strong>Email:</strong><br />
            <a href="mailto:info@vyshread.ru">info@vyshread.ru</a>
          </p>
          <p className="site-footer__contact-item">
            <strong>Телефон:</strong><br />
            <a href="tel:+79000000000">+7 (900) 000-00-00</a>
          </p>
          <p className="site-footer__contact-item">
            <strong>Адрес:</strong><br />
            г. Москва, ул. Учебная, д. 1
          </p>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="site-footer__bottom-inner">
          <p className="site-footer__text">&copy; 2026 ВышRead. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}