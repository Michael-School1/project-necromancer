import { describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ProjectForm from '../src/components/ProjectForm'
import { makeProject, renderWithProviders } from './test-utils'

describe('ProjectForm', () => {
  it('shows validation messages when submitted empty', async () => {
    const onSubmit = vi.fn()
    renderWithProviders(<ProjectForm submitText="Bury it" onSubmit={onSubmit} />)

    await userEvent.click(screen.getByRole('button', { name: 'Bury it' }))

    expect(await screen.findByText('Project name is required')).toBeInTheDocument()
    expect(screen.getByText('Description is required')).toBeInTheDocument()
    expect(screen.getByText('Repository link is required')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('rejects a repository link that is not a web address', async () => {
    renderWithProviders(<ProjectForm submitText="Bury it" onSubmit={vi.fn()} />)
    await userEvent.type(screen.getByLabelText(/Repository link/), 'github.com/no-https')
    await userEvent.click(screen.getByRole('button', { name: 'Bury it' }))
    expect(await screen.findByText('Must start with http:// or https://')).toBeInTheDocument()
  })

  it('fills in the fields when editing and sends the tech stack as a list', async () => {
    const onSubmit = vi.fn(async () => {})
    renderWithProviders(<ProjectForm initial={makeProject()} submitText="Save changes" onSubmit={onSubmit} />)

    expect(screen.getByLabelText(/Project name/)).toHaveValue('Space Shooter')
    expect(screen.getByLabelText(/Tech stack/)).toHaveValue('Unity, C#')

    await userEvent.click(screen.getByRole('button', { name: 'Save changes' }))

    await waitFor(() => expect(onSubmit).toHaveBeenCalled())
    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ name: 'Space Shooter', techStack: ['Unity', 'C#'] }))
  })
})
