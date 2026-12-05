import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import ProjectCard from '../src/components/ProjectCard'
import { makeProject, renderWithProviders } from './test-utils'

describe('ProjectCard', () => {
  it('shows the project details on a tombstone', () => {
    renderWithProviders(<ProjectCard project={makeProject()} />)
    expect(screen.getByText('Space Shooter')).toBeInTheDocument()
    expect(screen.getByText(/Dead/)).toBeInTheDocument()
    expect(screen.getByText('“Just one more feature...”')).toBeInTheDocument()
    expect(screen.getByText('Unity')).toBeInTheDocument()
    expect(screen.getByText('C#')).toBeInTheDocument()
    expect(screen.getByText('Died of: Scope creep')).toBeInTheDocument()
    expect(screen.getByText(/Buried by Michael/)).toBeInTheDocument()
  })

  it('links to the project page', () => {
    renderWithProviders(<ProjectCard project={makeProject()} />)
    expect(screen.getByRole('link')).toHaveAttribute('href', '/projects/project-1')
  })

  it('handles a project whose owner was deleted', () => {
    renderWithProviders(<ProjectCard project={makeProject({ owner: null })} />)
    expect(screen.getByText(/Buried by a deleted user/)).toBeInTheDocument()
  })

  it('matches the saved snapshot', () => {
    const { container } = renderWithProviders(<ProjectCard project={makeProject({ status: 'Being Revived' })} />)
    expect(container.firstChild).toMatchSnapshot()
  })
})
