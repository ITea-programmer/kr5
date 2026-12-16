export default function FormField({ label, error, children }) {
  return (
    <div className="order-form__field">
      {label && <label className="order-form__label">{label}</label>}
      {children}
      {error && <span className="order-form__error">{error}</span>}
    </div>
  );
}