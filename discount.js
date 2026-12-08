document.getElementById('year').textContent = new Date().getFullYear();

const priceInput = document.getElementById('price');
const discountInput = document.getElementById('discount');

document.getElementById('calculate').addEventListener('click', () => {
  const error = document.getElementById('error');
  const result = document.getElementById('result');

  error.textContent = '';
  result.hidden = true;

  const rawPrice = priceInput.value.trim();
  const rawDiscount = discountInput.value.trim();
  const price = Number(rawPrice);
  const discount = Number(rawDiscount);

  if (rawPrice === '' || rawDiscount === '' ||
      !Number.isFinite(price) || !Number.isFinite(discount)) {
    error.textContent = 'Please enter a valid original price and discount percentage.';
    return;
  }
  if (price < 0) {
    error.textContent = 'Original price cannot be negative.';
    return;
  }
  if (discount < 0 || discount > 100) {
    error.textContent = 'Discount must be between 0 and 100 percent.';
    return;
  }

  const saved = price * discount / 100;
  const finalPrice = price - saved;
  if (!Number.isFinite(saved) || !Number.isFinite(finalPrice)) {
    error.textContent = 'This price is too large to calculate safely. Please enter a smaller amount.';
    return;
  }

  const format = value => new Intl.NumberFormat(undefined, {
    maximumFractionDigits: 2
  }).format(value);

  document.getElementById('final-price').textContent = format(finalPrice);
  document.getElementById('saved-amount').textContent = 'You save ' + format(saved) + '.';
  result.hidden = false;
});
