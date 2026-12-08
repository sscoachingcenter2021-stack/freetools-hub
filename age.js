const dob = document.getElementById('dob');
const btn = document.getElementById('calculate');
const error = document.getElementById('error');
const result = document.getElementById('result');

function localDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return year + '-' + month + '-' + day;
}
function utcDate(year, month, day) {
  return new Date(Date.UTC(year, month, day));
}
function daysBetween(first, second) {
  return Math.round((second - first) / 86400000);
}

document.getElementById('year').textContent = new Date().getFullYear();
const today = new Date();
today.setHours(0, 0, 0, 0);
dob.max = localDateString(today);

btn.addEventListener('click', () => {
  error.textContent = '';
  result.hidden = true;
  if (!dob.value) {
    error.textContent = 'Please select your date of birth.';
    return;
  }

  const parts = dob.value.split('-').map(Number);
  const [birthYear, birthMonth, birthDay] = parts;
  const birth = utcDate(birthYear, birthMonth - 1, birthDay);
  const todayUtc = utcDate(today.getFullYear(), today.getMonth(), today.getDate());

  if (Number.isNaN(birth.getTime()) || birth > todayUtc ||
      birth.getUTCFullYear() !== birthYear ||
      birth.getUTCMonth() !== birthMonth - 1 ||
      birth.getUTCDate() !== birthDay) {
    error.textContent = 'Please enter a valid date that is not in the future.';
    return;
  }

  let years = todayUtc.getUTCFullYear() - birthYear;
  let months = todayUtc.getUTCMonth() - (birthMonth - 1);
  let days = todayUtc.getUTCDate() - birthDay;

  if (days < 0) {
    months--;
    days += new Date(Date.UTC(todayUtc.getUTCFullYear(), todayUtc.getUTCMonth(), 0)).getUTCDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  document.getElementById('years').textContent = years;
  document.getElementById('months').textContent = months;
  document.getElementById('days').textContent = days;

  let nextYear = todayUtc.getUTCFullYear();
  let nextBirthday = utcDate(nextYear, birthMonth - 1, birthDay);
  if (nextBirthday < todayUtc) {
    nextYear++;
    nextBirthday = utcDate(nextYear, birthMonth - 1, birthDay);
  }
  const remaining = daysBetween(todayUtc, nextBirthday);
  document.getElementById('next-birthday').textContent =
    remaining === 0 ? 'Happy birthday!' : remaining + ' day(s) until your next birthday.';

  result.hidden = false;
});