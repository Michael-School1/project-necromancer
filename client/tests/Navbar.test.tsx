import { describe, expect, it } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Navbar from '../src/components/Navbar'
import { makeSession, renderWithProviders } from './test-utils'

describe('Navbar', () => {
  it('shows the site name and logo', () => {
    renderWithProviders(<Navbar />)
    expect(screen.getByAltText('Team Undefined logo')).toBeInTheDocument()
    expect(screen.getByText('Necromancer')).toBeInTheDocument()
  })

  it('shows Home, Graveyard, Sign In and Sign Up when signed out', () => {
    renderWithProviders(<Navbar />)
    const nav = screen.getByRole('navigation')
    expect(within(nav).getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
    expect(within(nav).getByRole('link', { name: 'Graveyard' })).toHaveAttribute('href', '/graveyard')
    expect(screen.getByRole('link', { name: 'Sign In' })).toHaveAttribute('href', '/signin')
    expect(screen.getByRole('link', { name: 'Sign Up' })).toHaveAttribute('href', '/signup')
    expect(screen.queryByRole('button', { name: 'Sign Out' })).not.toBeInTheDocument()
  })

  it('shows the user name, My Profile and Sign Out when signed in', async () => {
    const { auth } = renderWithProviders(<Navbar />, { session: makeSession('Michael') })
    expect(screen.getByRole('link', { name: 'My Profile (Michael)' })).toHaveAttribute('href', '/profile')
    expect(screen.getByRole('link', { name: 'Bury a Project' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'My Projects' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Sign In' })).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Sign Out' }))
    expect(auth.logout).toHaveBeenCalled()
  })

  it('highlights the current page', () => {
    renderWithProviders(<Navbar />, { route: '/graveyard' })
    const nav = screen.getByRole('navigation')
    expect(within(nav).getByRole('link', { name: 'Graveyard' })).toHaveClass('active')
    expect(within(nav).getByRole('link', { name: 'Home' })).not.toHaveClass('active')
  })
})
