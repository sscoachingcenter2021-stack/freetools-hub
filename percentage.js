document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('calculate').addEventListener('click', () => {
  const percentInput = document.getElementById('percent');
  const amountInput = document.getElementById('amount');
  const error = document.getElementById('error');
  const result = document.getElementById('result');

  error.textContent = '';
  result.hidden = true;

  const rawPercent = percentInput.value.trim();
  const rawAmount = amountInput.value.trim();
  const percent = Number(rawPercent);
  const amount = Number(rawAmount);

  if (rawPercent === '' || rawAmount === '' ||
      !Number.isFinite(percent) || !Number.isFinite(amount)) {
    error.textContent = 'Please enter valid numbers in both fields.';
    return;
  }

  const answer = percent / 100 * amount;
  if (!Number.isFinite(answer)) {
    error.textContent = 'These values are too large to calculate safely. Please enter smaller numbers.';
    return;
  }

  document.getElementById('answer').textContent =
    new Intl.NumberFormat(undefined, { maximumFractionDigits: 8 }).format(answer);
  result.hidden = false;
});
