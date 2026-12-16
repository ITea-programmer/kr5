import { Link, NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';

export default function Header() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') || 'dark'
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const { count } = useCart();
  const { count: favCount } = useFavorites();
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-header__logo" to="/" aria-label="На главную" onClick={closeMenu}>
          <img src="/images/vyshread-logo.png" alt="ВышRead" className="site-header__logo-img" />
        </Link>

        <button className="theme-toggle" onClick={toggleTheme} aria-label="Переключить тему">
          <svg className="theme-toggle__icon-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
          <svg className="theme-toggle__icon-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        </button>

        <button
          className={`site-nav__burger ${menuOpen ? 'site-nav__burger--open' : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Открыть меню"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`site-nav ${menuOpen ? 'site-nav--open' : ''}`} aria-label="Основная навигация">
          <ul className="site-nav__list">
            <li><NavLink className="site-nav__link" to="/" end onClick={closeMenu}>Главная</NavLink></li>
            <li><NavLink className="site-nav__link" to="/catalog" onClick={closeMenu}>Каталог</NavLink></li>
            <li><NavLink className="site-nav__link" to="/order" onClick={closeMenu}>Оформить заказ</NavLink></li>
            <li>
              <NavLink className="site-nav__link" to="/cart" onClick={closeMenu}>
                Корзина{count > 0 && ` (${count})`}
              </NavLink>
            </li>
            <li>
              <NavLink className="site-nav__link" to="/favorites" onClick={closeMenu}>
                Избранное{favCount > 0 && ` (${favCount})`}
              </NavLink>
            </li>
            <li><NavLink className="site-nav__link" to="/account" onClick={closeMenu}>ЛК</NavLink></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}