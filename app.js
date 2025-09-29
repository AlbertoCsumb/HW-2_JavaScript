// <!-- Alberto Rodriguez -->
//  <!-- 9-28-25 -->
//   <!-- hw Js -->

// Helpers
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const fmt = n => '$' + n.toFixed(2);
const rows = [...document.querySelectorAll('#cart tbody tr')];

// Shipping costs + images
const shipCost = { std: 4, exp: 9, snail: 1 };
const shipImgSrc = {
  std: 'truck.jpg',
  exp: 'plane.jpg',
  snail: 'snail.jpg'
};

// Calculate a row subtotal
function calcRow(tr) {
  const price = Number($('.price', tr).textContent);
  let qty = Number($('input', tr).value);
  if (!Number.isFinite(qty) || qty < 0) qty = 0;
  const sub = price * qty;
  $('.sub', tr).textContent = sub.toFixed(2);
  tr.style.background = qty === 0 ? '#ffe6ea' : ''; // highlight when 0
  return sub;
}

// Sum all rows
function calcItems() {
  return rows.reduce((sum, tr) => sum + calcRow(tr), 0);
}

// Update totals + image
function updateTotals() {
  const items = calcItems();
  const shipKey = $('#ship').value;
  const shipping = shipCost[shipKey];
  const taxable = items + shipping;
  const tax = taxable * 0.08;
  const total = taxable + tax;

  // Update numbers
  $('#items').textContent = fmt(items);
  $('#shipAmt').textContent = fmt(shipping);
  $('#tax').textContent = fmt(tax);
  $('#total').textContent = fmt(total);

  // Dynamic shipping image
  $('#shipImg').src = shipImgSrc[shipKey];
}

// Event listeners
$('#update').addEventListener('click', updateTotals);
rows.forEach(tr => {
  const inp = tr.querySelector('input[type="number"]');
  inp.addEventListener('input', e => {
    if (e.target.value.includes('.')) {
      e.target.value = e.target.value.split('.')[0];
    }
    if (+e.target.value < 0) e.target.value = 0;
  });
  inp.addEventListener('change', updateTotals);
});
$('#ship').addEventListener('change', updateTotals);

// Initial run
updateTotals();
