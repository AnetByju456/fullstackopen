const { test, expect, beforeEach, describe } = require('@playwright/test')

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:3001/api/testing/reset')

    await request.post('http://localhost:3001/api/users', {
      data: {
        name: 'Test User',
        username: 'testuser',
        password: 'sekret'
      }
    })

    await page.goto('http://localhost:5173')
  })

  test('Login form is shown', async ({ page }) => {
    const locator = await page.getByText('Log in to application')
    await expect(locator).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await page.getByPlaceholder('username').fill('testuser')
      await page.getByPlaceholder('password').fill('sekret')
      await page.getByRole('button', { name: 'login' }).click()

      await expect(page.getByText('Test User logged in')).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await page.getByPlaceholder('username').fill('testuser')
      await page.getByPlaceholder('password').fill('wrong')
      await page.getByRole('button', { name: 'login' }).click()

      await expect(page.getByText('wrong username or password')).toBeVisible()
      await expect(page.getByText('Test User logged in')).not.toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await page.getByPlaceholder('username').fill('testuser')
      await page.getByPlaceholder('password').fill('sekret')
      await page.getByRole('button', { name: 'login' }).click()
      await expect(page.getByText('Test User logged in')).toBeVisible()
    })

    test('a new blog can be created', async ({ page }) => {
      await page.getByRole('button', { name: 'create new blog' }).click()

      await page.getByPlaceholder('title').fill('E2E Testing with Playwright')
      await page.getByPlaceholder('author').fill('Anet')
      await page.getByPlaceholder('url').fill('https://playwright.dev/')

      await page.getByRole('button', { name: 'create' }).click()

      await expect(page.getByText('E2E Testing with Playwright Anet')).toBeVisible()
    })

    test('a blog can be liked', async ({ page }) => {
      await page.getByRole('button', { name: 'create new blog' }).click()
      await page.getByPlaceholder('title').fill('Liking Blogs')
      await page.getByPlaceholder('author').fill('Anet')
      await page.getByPlaceholder('url').fill('https://example.com/')
      await page.getByRole('button', { name: 'create' }).click()
      await expect(page.getByText('Liking Blogs Anet')).toBeVisible()

      const blogDiv = page.locator('.blog', { hasText: 'Liking Blogs' })
      await blogDiv.getByRole('button', { name: 'view' }).click()
      await blogDiv.getByRole('button', { name: 'like' }).click()

      await expect(blogDiv.getByText('likes 1')).toBeVisible()
    })

    test('the user who created a blog can delete it', async ({ page }) => {
      await page.getByRole('button', { name: 'create new blog' }).click()
      await page.getByPlaceholder('title').fill('Blog To Delete')
      await page.getByPlaceholder('author').fill('Anet')
      await page.getByPlaceholder('url').fill('https://example.com/')
      await page.getByRole('button', { name: 'create' }).click()
      await expect(page.getByText('Blog To Delete Anet')).toBeVisible()

      const blogDiv = page.locator('.blog', { hasText: 'Blog To Delete' })
      await blogDiv.getByRole('button', { name: 'view' }).click()

      page.on('dialog', dialog => dialog.accept())
      await blogDiv.getByRole('button', { name: 'remove' }).click()

      await expect(page.getByText('Blog To Delete Anet')).not.toBeVisible()
    })
  })
})