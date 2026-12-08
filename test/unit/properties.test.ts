import { beforeEach, describe, expect, it, vi } from 'vitest'

type Result = { data: unknown; error: { message: string } | null; count?: number | null }

const state = vi.hoisted(() => ({
  result: { data: null, error: null } as Result,
  calls: [] as Array<[string, unknown[]]>,
}))

vi.mock('../../luxe-estate/lib/supabase', () => {
  const builder: Record<string, unknown> = {}
  for (const method of ['select', 'eq', 'order', 'range']) {
    builder[method] = (...args: unknown[]) => {
      state.calls.push([method, args])
      return builder
    }
  }
  builder.single = () => {
    state.calls.push(['single', []])
    return Promise.resolve(state.result)
  }
  builder.then = (resolve: (value: Result) => unknown) => resolve(state.result)
  return { supabase: { from: (table: string) => (state.calls.push(['from', [table]]), builder) } }
})

import {
  LISTINGS_PER_PAGE,
  getFeaturedProperties,
  getListings,
  getPropertyBySlug,
} from '../../luxe-estate/lib/properties'

const property = { id: 'p-1', slug: 'villa', title: 'Villa' }

const callsOf = (method: string) => state.calls.filter(([name]) => name === method).map(([, args]) => args)

describe('properties', () => {
  beforeEach(() => {
    state.calls = []
    state.result = { data: null, error: null }
    vi.spyOn(console, 'error').mockImplementation(() => undefined)
  })

  describe('getListings', () => {
    it('should return the page data with the computed total pages', async () => {
      state.result = { data: [property], error: null, count: 17 }

      const result = await getListings(1)

      expect(result).toEqual({ data: [property], count: 17, totalPages: 3 })
      expect(callsOf('from')).toEqual([['properties']])
      expect(callsOf('eq')).toEqual([['is_featured', false]])
    })

    it('should request the range that matches the page number', async () => {
      state.result = { data: [], error: null, count: 20 }

      await getListings(3)

      expect(callsOf('range')).toEqual([[2 * LISTINGS_PER_PAGE, 3 * LISTINGS_PER_PAGE - 1]])
    })

    it('should default to the first page', async () => {
      state.result = { data: [], error: null, count: 0 }

      await getListings()

      expect(callsOf('range')).toEqual([[0, LISTINGS_PER_PAGE - 1]])
    })

    it('should fall back to empty values when the count and data are missing', async () => {
      state.result = { data: null, error: null, count: null }

      expect(await getListings(1)).toEqual({ data: [], count: 0, totalPages: 0 })
    })

    it('should return an empty result and log when supabase fails', async () => {
      state.result = { data: null, error: { message: 'boom' } }

      expect(await getListings(1)).toEqual({ data: [], count: 0, totalPages: 0 })
      expect(console.error).toHaveBeenCalledWith('Error fetching properties:', 'boom')
    })
  })

  describe('getFeaturedProperties', () => {
    it('should return only the featured properties', async () => {
      state.result = { data: [property], error: null }

      expect(await getFeaturedProperties()).toEqual([property])
      expect(callsOf('eq')).toEqual([['is_featured', true]])
    })

    it('should return an empty list when there is no data', async () => {
      state.result = { data: null, error: null }

      expect(await getFeaturedProperties()).toEqual([])
    })

    it('should return an empty list and log when supabase fails', async () => {
      state.result = { data: null, error: { message: 'down' } }

      expect(await getFeaturedProperties()).toEqual([])
      expect(console.error).toHaveBeenCalledWith('Error fetching featured properties:', 'down')
    })
  })

  describe('getPropertyBySlug', () => {
    it('should return the property that matches the slug', async () => {
      state.result = { data: property, error: null }

      expect(await getPropertyBySlug('villa')).toEqual(property)
      expect(callsOf('eq')).toEqual([['slug', 'villa']])
    })

    it('should return null and log when the property is not found', async () => {
      state.result = { data: null, error: { message: 'not found' } }

      expect(await getPropertyBySlug('missing')).toBeNull()
      expect(console.error).toHaveBeenCalledWith('Error fetching property by slug:', 'not found')
    })
  })
})
