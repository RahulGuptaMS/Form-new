const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2, '0');
const now = new Date();
const today = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`;
const dmy = d => d.split('-').reverse().join('-');

$('bdate').value = today;
$('jdate').min = today;
$('dob').max = today;

$('dob').addEventListener('input', () => {
  const d = new Date($('dob').value);
  if (isNaN(d)) { $('age').value = ''; return; }
  let age = now.getFullYear() - d.getFullYear();
  const m = now.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) age--;
  $('age').value = age >= 0 && age < 121 ? age : '';
});

$('train').addEventListener('input', e => e.target.value = e.target.value.replace(/\D/g, ''));
$('aadhaar').addEventListener('input', e =>
  e.target.value = e.target.value.replace(/\D/g, '').slice(0, 12).replace(/(\d{4})(?=\d)/g, '$1 '));

const boxes = [...document.querySelectorAll('.agree')];
boxes.forEach(b => b.addEventListener('change', () =>
  $('wrap').classList.toggle('show', boxes.every(x => x.checked))));

$('form').addEventListener('submit', e => {
  e.preventDefault();
  $('err').textContent = '';
  if (!boxes.every(x => x.checked)) return;
  if ($('age').value === '') { $('err').textContent = 'Please enter a valid date of birth.'; return; }
  const v = id => $(id).value.trim();
  const msg = [
    '*🚆 Train Ticket Request*',
    `Name: ${v('name')}`,
    `DOB: ${dmy(v('dob'))}`,
    `Age: ${v('age')}`,
    `Aadhaar No: ${v('aadhaar')}`,
    `From: ${v('from')}`,
    `To: ${v('to')}`,
    `Train No: ${v('train')}`,
    `Booking Date: ${dmy(v('bdate'))}`,
    `Journey Date: ${dmy(v('jdate'))}`,
    '',
    '✅ I have accepted all the terms.'
  ].join('\n');
  location.href = 'https://wa.me/919155163417?text=' + encodeURIComponent(msg);
});