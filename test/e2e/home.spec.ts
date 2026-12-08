import { expect, test } from '@playwright/test'

test.describe('home page', () => {
  test('should render the sections with the properties from the data source', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByRole('heading', { name: 'Featured Collections' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'New in Market' })).toBeVisible()
    await expect(page.getByText('Stub Villa').first()).toBeVisible()
  })

  test('should render the pagination for a multi page result', async ({ page }) => {
    await page.goto('/')

    const nav = page.getByRole('navigation', { name: 'Property listings pagination' })
    await expect(nav.getByRole('link', { name: '3' })).toBeVisible()
    await expect(nav.getByRole('link', { name: 'Next page' })).toBeVisible()
  })

  test('should render the property detail page for a known slug', async ({ page }) => {
    const response = await page.goto('/properties/stub-villa')

    expect(response?.status()).toBe(200)
    await expect(page.getByText('Stub Villa').first()).toBeVisible()
  })
})
