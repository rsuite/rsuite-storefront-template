import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkout, delivery, update, subtotal, initial, available } from '../src/model.ts';
const chair = { id: 'chair', color: 'Moss', qty: 2 };
test('inventory is per variant, persists across purchases and cannot go negative', () => {
  const shop = update(initial(), chair);
  assert.equal(update(shop, { ...chair, qty: 3 }), shop);
  const next = checkout(shop, 'Delivery');
  assert.equal(next.bag.length, 0);
  assert.equal(available(next, chair), 0);
  assert.equal(available(next, { ...chair, color: 'Rose' }), 2);
  assert.equal(next.orders[0].shipping, 0);
  assert.equal(checkout(next, 'Pickup'), next);
});
test('line adjustments and shipping use the current bag', () => {
  const l = { id: 'lamp', color: 'Ember', qty: 1 };
  const shop = update(initial(), l);
  assert.equal(subtotal(shop.bag), 148);
  assert.equal(checkout(shop, 'Delivery').orders[0].shipping, 15);
  assert.equal(checkout(shop, 'Pickup').orders[0].shipping, 0);
  assert.equal(delivery(250), 0);
  assert.equal(update(shop, { ...l, qty: 0 }).bag.length, 0);
  assert.equal(update(shop, { ...l, color: 'Oat' }).bag.length, 2);
});
