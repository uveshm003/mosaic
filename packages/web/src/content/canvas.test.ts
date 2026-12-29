import { expect, test } from 'vitest'
import { caseRows } from './canvas'

test('labelled lines become rows', () => {
  expect(
    caseRows('Situation: One app was planned.\n\nResult: Two shipped: Plus and Lite.'),
  ).toEqual([
    { label: 'Situation', text: 'One app was planned.' },
    { label: 'Result', text: 'Two shipped: Plus and Lite.' },
  ])
})

test('plain prose is not a case table', () => {
  expect(caseRows('Content changes without a visit to the robot.')).toEqual([])
  expect(caseRows('Situation: One app.\nThen something else happened.')).toEqual([])
  expect(caseRows(null)).toEqual([])
})
