const PHONE_REGEX = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;

export function validateOrderForm(values) {
  const errors = {};

  if (!values.name.trim()) errors.name = 'Введите ФИО';
  else if (values.name.trim().length < 2) errors.name = 'ФИО слишком короткое';

  if (!values.email.trim()) errors.email = 'Введите e-mail';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Некорректный e-mail';

  if (!values.phone.trim()) errors.phone = 'Введите телефон';
  else if (!PHONE_REGEX.test(values.phone)) errors.phone = 'Формат: +7 (900) 000-00-00';

  if (!values.book) errors.book = 'Выберите книгу';
  if (!values.delivery) errors.delivery = 'Выберите способ доставки';
  if (values.delivery && values.delivery !== 'pickup' && !values.address.trim()) {
    errors.address = 'Укажите адрес доставки';
  }
  if (!values.consent) errors.consent = 'Необходимо согласие на обработку данных';

  return errors;
}