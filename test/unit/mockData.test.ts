import { describe, expect, it } from 'vitest'
import { featuredCollections, newListings } from '../../luxe-estate/lib/mockData'

describe('mock data', () => {
  it('should only mark the featured collections as featured', () => {
    expect(featuredCollections.length).toBeGreaterThan(0)
    expect(featuredCollections.every((item) => item.isFeatured)).toBe(true)
  })

  it('should give every item a unique id', () => {
    for (const items of [featuredCollections, newListings]) {
      const ids = items.map((item) => item.id)
      expect(new Set(ids).size).toBe(ids.length)
    }
  })

  it('should only use the known listing statuses', () => {
    expect(newListings.every((item) => ['FOR SALE', 'FOR RENT'].includes(item.status))).toBe(true)
  })
})
