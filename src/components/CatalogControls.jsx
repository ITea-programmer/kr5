export default function CatalogControls({
  search, onSearchChange,
  categories, selectedCategory, onCategoryChange,
  priceFrom, onPriceFromChange,
  priceTo, onPriceToChange,
  sort, onSortChange,
}) {
  return (
    <aside className="catalog-filters">
      <h2 className="catalog-filters__title">Фильтры</h2>

      <form className="filters-form" onSubmit={(e) => e.preventDefault()}>

        <fieldset className="filters-form__group">
          <legend className="filters-form__legend">Поиск</legend>
          <input
            type="search"
            className="filters-form__input"
            placeholder="Название или автор..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </fieldset>

        <fieldset className="filters-form__group">
          <legend className="filters-form__legend">Раздел математики</legend>

          <label className="filters-form__label">
            <input
              className="filters-form__checkbox"
              type="radio"
              name="category"
              value="all"
              checked={selectedCategory === 'all'}
              onChange={() => onCategoryChange('all')}
            />
            Все разделы
          </label>

          {categories.map((c) => (
            <label className="filters-form__label" key={c}>
              <input
                className="filters-form__checkbox"
                type="radio"
                name="category"
                value={c}
                checked={selectedCategory === c}
                onChange={() => onCategoryChange(c)}
              />
              {c}
            </label>
          ))}
        </fieldset>

        <fieldset className="filters-form__group">
          <legend className="filters-form__legend">Цена</legend>

          <label className="filters-form__label" htmlFor="price-from">От</label>
          <input
            className="filters-form__input"
            id="price-from"
            type="number"
            min="0"
            placeholder="0"
            value={priceFrom}
            onChange={(e) => onPriceFromChange(e.target.value)}
          />

          <label className="filters-form__label" htmlFor="price-to">До</label>
          <input
            className="filters-form__input"
            id="price-to"
            type="number"
            min="0"
            placeholder="3000"
            value={priceTo}
            onChange={(e) => onPriceToChange(e.target.value)}
          />
        </fieldset>

        <fieldset className="filters-form__group">
          <legend className="filters-form__legend">Сортировка</legend>
          <select
            className="filters-form__input"
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="title-asc">Название (А–Я)</option>
            <option value="title-desc">Название (Я–А)</option>
            <option value="price-asc">Цена (по возрастанию)</option>
            <option value="price-desc">Цена (по убыванию)</option>
          </select>
        </fieldset>
      </form>
    </aside>
  );
}