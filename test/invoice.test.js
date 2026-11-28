const test = require('node:test');
const assert = require('node:assert/strict');
const pricing = require('../lib/pricing');
const invoice = require('../lib/invoice');

function item(hsn, price, qty) {
  return { name: 'Fixture ' + hsn, sku: hsn, hsn, price, qty };
}

// Synthetic prices with the line shapes and coupon scenarios from the four examples.
// Amounts are gross subtotal, discount, GST and final total, in that order.
const cases = [
  { id: 1001, label: 'mixed GST', items: [item('0902', 100, 2), item('0713', 100, 2)],
    checkout: [400, 0, 46, 446] },
  { id: 1002, label: 'SAVE10', coupon: 'SAVE10', items: [item('1006', 300, 1), item('1512', 150, 2)],
    checkout: [600, 60, 27, 567] },
  { id: 1004, label: 'capped SAVE10', coupon: 'SAVE10', items: [item('1508', 1000, 2)],
    checkout: [2000, 150, 92.5, 1942.5] },
  { id: 1008, label: '18% baseline', items: [item('0902', 100, 1), item('2106', 50, 2)],
    checkout: [200, 0, 36, 236] }
];

function amounts(result) {
  return [result.subtotal, result.discount, result.tax, result.total];
}

for (const order of cases) {
  test('#' + order.id + ' ' + order.label, () => {
    const billed = pricing.computeTotals(order.items, order.coupon);
    const printed = invoice.computeInvoiceFigures(order);
    assert.deepEqual(amounts(billed), order.checkout);
    assert.deepEqual(amounts(printed), amounts(billed));
    assert.equal(printed.cgst, billed.cgst);
    assert.equal(printed.sgst, billed.sgst);
    assert.deepEqual(printed.rows.map(row => [row.gstPercent, row.lineTax, row.line]),
      billed.lines.map(line => [line.gstPercent, line.tax, line.gross]));
  });
}
