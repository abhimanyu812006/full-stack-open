import { expect, test } from '@playwright/test'

const apiBase = 'http://localhost:3003'
const user = { username: 'e2euser', name: 'E2E User', password: 'secret' }

test.beforeEach(async ({ request }) => {
  await request.post(`${apiBase}/api/users`, { data: user })
  const login = await request.post(`${apiBase}/api/login`, { data: { username: user.username, password: user.password } })
  const { token } = await login.json()
  const blogs = await (await request.get(`${apiBase}/api/blogs`)).json()
  for (const blog of blogs) {
    await request.delete(`${apiBase}/api/blogs/${blog.id}`, { headers: { Authorization: `Bearer ${token}` } })
  }
})

test('login form is shown on login page', async ({ page }) => {
  await page.goto('/login')
  await expect(page.getByRole('heading', { name: 'Log in to application' })).toBeVisible()
})

test('login succeeds with correct credentials', async ({ page }) => {
  await page.goto('/login')
  await page.getByLabel('username').fill(user.username)
  await page.getByLabel('password').fill(user.password)
  await page.getByRole('button', { name: 'login' }).click()
  await expect(page.getByText('E2E User logged in')).toBeVisible()
})

test('login fails with wrong credentials', async ({ page }) => {
  await page.goto('/login')
  await page.getByLabel('username').fill(user.username)
  await page.getByLabel('password').fill('wrong-password')
  await page.getByRole('button', { name: 'login' }).click()
  await expect(page.getByText('invalid username or password')).toBeVisible()
})

test.describe('when logged in', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login')
    await page.getByLabel('username').fill(user.username)
    await page.getByLabel('password').fill(user.password)
    await page.getByRole('button', { name: 'login' }).click()
    await expect(page.getByText('E2E User logged in')).toBeVisible()
  })

  test('a logged-in user can create, like, and delete a blog', async ({ page }) => {
    await page.getByRole('link', { name: 'new blog' }).click()
    await page.getByLabel('title').fill('E2E blog')
    await page.getByLabel('author').fill('E2E author')
    await page.getByLabel('url').fill('https://example.com/e2e')
    await page.getByRole('button', { name: 'create' }).click()
    await expect(page.getByRole('link', { name: 'E2E blog' })).toBeVisible()

    const blog = page.getByTestId('blog').filter({ hasText: 'E2E blog' })
    await blog.getByRole('button', { name: 'view' }).click()
    await blog.getByRole('button', { name: 'like' }).click()
    await expect(blog).toContainText('likes 1')
    await page.once('dialog', (dialog) => dialog.accept())
    await blog.getByRole('button', { name: 'remove' }).click()
    await expect(page.getByRole('link', { name: 'E2E blog' })).toHaveCount(0)
  })
})
