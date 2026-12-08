import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'

import { Blog } from './Blog'

const blog = {
  id: '1',
  title: 'Testing React applications',
  author: 'Test Author',
  url: 'https://example.com/testing',
  likes: 7,
  user: { id: 'user-1', name: 'Test User', username: 'tester' },
}

describe('Blog component', () => {
  test('shows title and author but hides details by default', () => {
    render(<Blog blog={blog} user={{ id: 'user-1' }} onLike={vi.fn()} onDelete={vi.fn()} />)
    expect(screen.getByText(blog.title)).toBeInTheDocument()
    expect(screen.getByText(blog.author)).toBeInTheDocument()
    expect(screen.queryByText(blog.url)).not.toBeInTheDocument()
    expect(screen.queryByText(`likes ${blog.likes}`)).not.toBeInTheDocument()
  })

  test('shows URL and likes after details are opened', () => {
    render(<Blog blog={blog} user={{ id: 'user-1' }} onLike={vi.fn()} onDelete={vi.fn()} />)
    fireEvent.click(screen.getByRole('button', { name: 'view' }))
    expect(screen.getByText(blog.url)).toBeInTheDocument()
    expect(screen.getByText(`likes ${blog.likes}`)).toBeInTheDocument()
  })

  test('calls the like handler twice when like is clicked twice', () => {
    const onLike = vi.fn()
    render(<Blog blog={blog} user={{ id: 'user-1' }} onLike={onLike} onDelete={vi.fn()} />)
    fireEvent.click(screen.getByRole('button', { name: 'view' }))
    fireEvent.click(screen.getByRole('button', { name: 'like' }))
    fireEvent.click(screen.getByRole('button', { name: 'like' }))
    expect(onLike).toHaveBeenCalledTimes(2)
  })
})
