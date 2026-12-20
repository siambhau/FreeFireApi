import test from 'node:test'
import assert from 'node:assert/strict'
import {
  API_GROUPS,
  NAV_ITEMS,
  REGIONS,
  HTTP_STATUSES,
  ERROR_CODES,
  getTotalEndpoints,
} from './nav'

test('API_GROUPS has exactly 20 groups matching README.md v8.0', () => {
  assert.equal(API_GROUPS.length, 20)
})

test('total documented endpoints across all groups equals 45', () => {
  assert.equal(getTotalEndpoints(), 45)
})

test('NAV_ITEMS api section matches API_GROUPS 1-to-1', () => {
  const apiNav = NAV_ITEMS.filter(item => item.group === 'api')
  assert.equal(apiNav.length, API_GROUPS.length)
  apiNav.forEach((navItem, idx) => {
    assert.equal(navItem.id, API_GROUPS[idx].id)
    assert.equal(navItem.label, API_GROUPS[idx].name)
    assert.equal(navItem.count, API_GROUPS[idx].count)
  })
})

test('Supported regions, HTTP statuses, and error_code counts match README.md v8.0', () => {
  assert.equal(REGIONS.length, 16)
  assert.equal(HTTP_STATUSES.length, 12)
  assert.equal(ERROR_CODES.length, 15)
})
