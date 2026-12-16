import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LibrarySection } from './LibrarySection'

describe('LibrarySection', () => {
  it('shows a cover for every comic in the archive', () => {
    render(<LibrarySection />)
    expect(screen.getByAltText('THE CELESTIAL VORTEX')).toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(6)
  })

  it('starts on "All Categories" and switches tabs on click', async () => {
    render(<LibrarySection />)
    const all = screen.getByRole('button', { name: 'All Categories' })
    const seinen = screen.getByRole('button', { name: 'Seinen' })
    expect(all).toHaveClass('active')

    await userEvent.click(seinen)

    expect(seinen).toHaveClass('active')
    expect(all).not.toHaveClass('active')
  })
})
