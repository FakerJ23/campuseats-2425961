import { describe, it, expect } from 'vitest'
import { filterMenuByCategory } from '../features.js'

const sampleMenu = [
  { id: '1', name: 'Nasi Lemak Biasa', category: 'Nasi Lemak', price: 3.5 },
  { id: '2', name: 'Mee Goreng Mamak', category: 'Noodles', price: 6.0 },
  { id: '3', name: 'Nasi Ayam Penyet', category: 'Rice Dishes', price: 8.5 },
]

describe('filterMenuByCategory (Digit 1)', () => {
  it('returns only items matching the selected category', () => {
    const result = filterMenuByCategory(sampleMenu, 'Noodles')
    expect(result).toHaveLength(1)
    expect(result[0].name).toBe('Mee Goreng Mamak')
  })

  it('returns all items when category is "All"', () => {
    expect(filterMenuByCategory(sampleMenu, 'All')).toEqual(sampleMenu)
  })

  it('returns an empty array for an unknown category', () => {
    expect(filterMenuByCategory(sampleMenu, 'Desserts')).toEqual([])
  })
})
