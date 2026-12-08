import { describe, expect, it } from 'vitest'
import { getPageNumbers } from '../../src/pagination'

describe('getPageNumbers', () => {
  it('should list every page when there are seven or fewer', () => {
    expect(getPageNumbers(1, 7)).toEqual([1, 2, 3, 4, 5, 6, 7])
  })

  it('should return no pages when there are none', () => {
    expect(getPageNumbers(1, 0)).toEqual([])
  })

  it('should collapse the end with an ellipsis near the first page', () => {
    expect(getPageNumbers(1, 10)).toEqual([1, 2, 'ellipsis', 10])
  })

  it('should keep the first pages contiguous up to page three', () => {
    expect(getPageNumbers(3, 10)).toEqual([1, 2, 3, 4, 'ellipsis', 10])
  })

  it('should collapse both sides in the middle', () => {
    expect(getPageNumbers(5, 10)).toEqual([1, 'ellipsis', 4, 5, 6, 'ellipsis', 10])
  })

  it('should collapse the start with an ellipsis near the last page', () => {
    expect(getPageNumbers(10, 10)).toEqual([1, 'ellipsis', 9, 10])
  })

  it('should keep the last pages contiguous from the third to last page', () => {
    expect(getPageNumbers(8, 10)).toEqual([1, 'ellipsis', 7, 8, 9, 10])
  })
})
