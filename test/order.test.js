import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { checkInvoice, money } from '../.verification/tests/features/order/model/invoice.js'
import { getOrder } from '../.verification/tests/features/order/model/order.js'
import { stages } from '../.verification/tests/features/order/model/orderStages.js'
import { filterItems, productFilter } from '../.verification/tests/features/order/model/productFilters.js'

const order = JSON.parse(readFileSync(new URL('../src/features/order/data/order.json', import.meta.url), 'utf8'))

test('9 предложений на 131 786 ₽, позиция 10 без цены', () => {
  assert.equal(checkInvoice(order), 13178600)
  assert.equal(money(order.totalKopecks).replaceAll('\u00a0', ' '), '131 786 ₽')
  assert.equal(filterItems(order.items, productFilter.matched, '').length, 9)
  const pending = filterItems(order.items, productFilter.pending, '')
  assert.deepEqual(pending.map(x => x.id), [10])
  assert.equal(pending[0].lineTotalKopecks, null)
})

test('проверка останавливает показ неверной суммы', () => {
  const bad = structuredClone(order)
  bad.items[0].quantity++
  assert.throws(() => checkInvoice(bad), /позиция № 1/)
  assert.throws(() => checkInvoice({ ...order, totalKopecks: 0 }), /Итог/)
})

test('при приёме нет предложений и цен, исходные данные сохранены', () => {
  const { items: early, invoice } = getOrder(order, stages.received.value)
  assert.equal(invoice, null)
  assert.equal(early.length, 10)
  assert.ok(early.every(item => !item.supplierName && item.lineTotalKopecks === null))
  assert.equal(checkInvoice(order), 13178600)
})

test('поиск по обеим сторонам и артикулу совместим с фильтром', () => {
  for (const text of ['НПВХ для', 'sinikon', ' demo-001 ']) {
    assert.deepEqual(filterItems(order.items, productFilter.matched, text).map(x => x.id), [1])
    assert.deepEqual(filterItems(order.items, productFilter.pending, text), [])
  }
})


test('согласование не меняет сумму и оплату', () => {
  for (const stage of [stages.matching.value, stages.review.value, stages.completed.value]) {
    const { invoice, count } = getOrder(order, stage)
    assert.equal(count, 9)
    assert.equal(invoice.payment, 'Не оплачен')
    assert.equal(invoice.amount, money(order.totalKopecks))
  }
})
