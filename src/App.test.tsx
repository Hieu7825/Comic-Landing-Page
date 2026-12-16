import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('App', () => {
  it('opens the search panel and closes it with Escape', async () => {
    render(<App />)
    const placeholder = /Search Solo Leveling/i
    expect(screen.queryByPlaceholderText(placeholder)).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Search comics' }))
    expect(screen.getByPlaceholderText(placeholder)).toBeInTheDocument()

    await userEvent.keyboard('{Escape}')
    expect(screen.queryByPlaceholderText(placeholder)).not.toBeInTheDocument()
  })

  it('opens the sign-in form', async () => {
    render(<App />)
    await userEvent.click(screen.getByRole('button', { name: 'Sign In' }))
    expect(screen.getByPlaceholderText('reader@comichub.io')).toBeInTheDocument()
  })
})
