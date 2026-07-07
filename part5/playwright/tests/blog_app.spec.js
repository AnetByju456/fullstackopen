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
    test('only the user who added the blog sees its delete button', async ({ page, request }) => {
      await request.post('http://localhost:3001/api/users', {
        data: {
          name: 'Second User',
          username: 'seconduser',
          password: 'sekret2'
        }
      })

      await page.getByRole('button', { name: 'create new blog' }).click()
      await page.getByPlaceholder('title').fill('Owner Only Blog')
      await page.getByPlaceholder('author').fill('Anet')
      await page.getByPlaceholder('url').fill('https://example.com/')
      await page.getByRole('button', { name: 'create' }).click()
      await expect(page.getByText('Owner Only Blog Anet')).toBeVisible()

      const blogDiv = page.locator('.blog', { hasText: 'Owner Only Blog' })
      await blogDiv.getByRole('button', { name: 'view' }).click()
      await expect(blogDiv.getByRole('button', { name: 'remove' })).toBeVisible()

      await page.getByRole('button', { name: 'logout' }).click()

      await page.getByPlaceholder('username').fill('seconduser')
      await page.getByPlaceholder('password').fill('sekret2')
      await page.getByRole('button', { name: 'login' }).click()
      await expect(page.getByText('Second User logged in')).toBeVisible()

      const sameBlogDiv = page.locator('.blog', { hasText: 'Owner Only Blog' })
      await sameBlogDiv.getByRole('button', { name: 'view' }).click()
      await expect(sameBlogDiv.getByRole('button', { name: 'remove' })).not.toBeVisible()
    })

    test('blogs are ordered by likes, most liked first', async ({ page }) => {
      const createBlog = async (title, likes) => {
        await page.getByRole('button', { name: 'create new blog' }).click()
        await page.getByPlaceholder('title').fill(title)
        await page.getByPlaceholder('author').fill('Anet')
        await page.getByPlaceholder('url').fill('https://example.com/')
        await page.getByRole('button', { name: 'create' }).click()
        await expect(page.getByText(`${title} Anet`)).toBeVisible()

        const blogDiv = page.locator('.blog', { hasText: title })
        await blogDiv.getByRole('button', { name: 'view' }).click()
        for (let i = 0; i < likes; i++) {
          await blogDiv.getByRole('button', { name: 'like' }).click()
          await expect(blogDiv.getByText(`likes ${i + 1}`)).toBeVisible()
        }
      }

      await createBlog('Low Likes Blog', 1)
      await createBlog('High Likes Blog', 3)
      await createBlog('Medium Likes Blog', 2)

      const blogTitles = await page.locator('.blogSummary').allTextContents()

      expect(blogTitles[0]).toContain('High Likes Blog')
      expect(blogTitles[1]).toContain('Medium Likes Blog')
      expect(blogTitles[2]).toContain('Low Likes Blog')
    })

  })
})