const form = document.getElementById('bmi-form');
const errorAlert = document.getElementById('error-alert');

form.addEventListener('submit', function (event) {
  const weight = parseFloat(document.getElementById('weight').value);
  const height = parseFloat(document.getElementById('height').value);

  if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
    event.preventDefault();
    errorAlert.classList.remove('d-none');
  } else {
    errorAlert.classList.add('d-none');
  }
});