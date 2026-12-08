import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'

import BlogForm from './BlogForm'

describe('BlogForm', () => {
  test('calls create handler with form details', () => {
    const onCreate = vi.fn()
    render(<BlogForm onCreate={onCreate} />)

    fireEvent.change(screen.getByLabelText(/title/i), { target: { value: 'A title' } })
    fireEvent.change(screen.getByLabelText(/author/i), { target: { value: 'An author' } })
    fireEvent.change(screen.getByLabelText(/url/i), { target: { value: 'https://example.com' } })
    fireEvent.click(screen.getByRole('button', { name: 'create' }))

    expect(onCreate).toHaveBeenCalledWith({ title: 'A title', author: 'An author', url: 'https://example.com' })
  })
})
