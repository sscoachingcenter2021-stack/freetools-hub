document.getElementById('year').textContent = new Date().getFullYear();

const units = {
  length: {
    mm: { label: 'Millimetres (mm)', factor: 0.001 },
    cm: { label: 'Centimetres (cm)', factor: 0.01 },
    m: { label: 'Metres (m)', factor: 1 },
    km: { label: 'Kilometres (km)', factor: 1000 },
    in: { label: 'Inches (in)', factor: 0.0254 },
    ft: { label: 'Feet (ft)', factor: 0.3048 },
    yd: { label: 'Yards (yd)', factor: 0.9144 },
    mi: { label: 'Miles (mi)', factor: 1609.344 }
  },
  weight: {
    mg: { label: 'Milligrams (mg)', factor: 0.000001 },
    g: { label: 'Grams (g)', factor: 0.001 },
    kg: { label: 'Kilograms (kg)', factor: 1 },
    oz: { label: 'Ounces (oz)', factor: 0.028349523125 },
    lb: { label: 'Pounds (lb)', factor: 0.45359237 }
  },
  temperature: {
    c: { label: 'Celsius (°C)' },
    f: { label: 'Fahrenheit (°F)' },
    k: { label: 'Kelvin (K)' }
  }
};

const category = document.getElementById('category');
const fromUnit = document.getElementById('from-unit');
const toUnit = document.getElementById('to-unit');
const valueInput = document.getElementById('value');
const error = document.getElementById('error');
const result = document.getElementById('result');

function populateUnits() {
  const options = units[category.value];
  const previousFrom = fromUnit.value;
  const previousTo = toUnit.value;
  fromUnit.replaceChildren();
  toUnit.replaceChildren();

  Object.entries(options).forEach(([key, unit]) => {
    fromUnit.add(new Option(unit.label, key));
    toUnit.add(new Option(unit.label, key));
  });

  fromUnit.value = options[previousFrom] ? previousFrom : Object.keys(options)[0];
  toUnit.value = options[previousTo] ? previousTo : Object.keys(options)[1] || Object.keys(options)[0];
  error.textContent = '';
  result.hidden = true;
}

function convertTemperature(value, from, to) {
  let celsius;
  if (from === 'c') celsius = value;
  if (from === 'f') celsius = (value - 32) * 5 / 9;
  if (from === 'k') celsius = value - 273.15;

  if (to === 'c') return celsius;
  if (to === 'f') return celsius * 9 / 5 + 32;
  return celsius + 273.15;
}

function format(value) {
  if (Object.is(value, -0)) value = 0;
  return Number(value.toFixed(6)).toLocaleString(undefined, { maximumFractionDigits: 6 });
}

category.addEventListener('change', populateUnits);
document.getElementById('convert').addEventListener('click', () => {
  error.textContent = '';
  result.hidden = true;

  const raw = valueInput.value.trim();
  const value = Number(raw);
  if (raw === '' || !Number.isFinite(value)) {
    error.textContent = 'Please enter a valid number to convert.';
    return;
  }

  const from = fromUnit.value;
  const to = toUnit.value;
  let converted;

  if (category.value === 'temperature') {
    const celsius = from === 'c' ? value : from === 'f' ? (value - 32) * 5 / 9 : value - 273.15;
    if (celsius < -273.15) {
      error.textContent = 'Temperature cannot be below absolute zero (-273.15 °C).';
      return;
    }
    converted = convertTemperature(value, from, to);
  } else {
    converted = value * units[category.value][from].factor / units[category.value][to].factor;
  }

  if (!Number.isFinite(converted)) {
    error.textContent = 'This value is outside the supported calculation range.';
    return;
  }

  document.getElementById('answer').textContent = format(converted);
  document.getElementById('conversion-detail').textContent =
    format(value) + ' ' + units[category.value][from].label + ' = ' +
    format(converted) + ' ' + units[category.value][to].label;
  result.hidden = false;
});

populateUnits();