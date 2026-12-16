import test from 'node:test'
import assert from 'node:assert/strict'
import { task, remaining, ordered, progress } from './src/plan.js'

const date = '2027-01-01'
const a = task('  Математика ', date)
const b = task('История', '2026-12-31')
const c = { ...b, done: true }
test('Убираем пробелы', () => assert.equal(a.title, 'Математика'))
test('Пустое название', () => assert.throws(() => task(' ', date)))
test('Длинное название', () => assert.throws(() => task('а'.repeat(81), date)))
test('Несуществующий день', () => assert.throws(() => task('Тест', '2027-02-29')))
test('Сегодня', () => assert.equal(remaining(date, date), 0))
test('Просрочка на границе года', () => assert.equal(remaining(b.due, date), -1))
test('Високосный год', () => assert.equal(remaining('2028-03-01','2028-02-28'), 2))
test('Сданные в конце, ближайшие в начале', () => assert.deepEqual(ordered([c,a,b]), [b,a,c]))
test('Нет работ', () => assert.equal(progress([]), 0))
test('Округление процента', () => assert.equal(progress([a,b,c]), 33))
test('Всё сдано', () => assert.equal(progress([c]), 100))
