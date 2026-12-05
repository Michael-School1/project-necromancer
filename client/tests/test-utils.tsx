import type { ReactElement } from 'react'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ThemeProvider } from '@mui/material/styles'
import { vi } from 'vitest'
import theme from '../src/theme'
import { AuthContext } from '../src/lib/authContext'
import type { AuthState } from '../src/lib/authContext'
import type { Project, Session } from '../src/lib/types'

export function makeSession(name = 'Michael'): Session {
  return { token: 'test-token', user: { _id: 'user-1', name, email: 'michael@test.com' } }
}

export function makeProject(changes: Partial<Project> = {}): Project {
  return {
    _id: 'project-1',
    name: 'Space Shooter',
    description: 'A 2D arcade shooter with waves of enemies and boss fights.',
    repoLink: 'https://github.com/test/space-shooter',
    techStack: ['Unity', 'C#'],
    causeOfDeath: 'Scope creep',
    epitaph: 'Just one more feature...',
    status: 'Dead',
    respects: 3,
    owner: { _id: 'user-1', name: 'Michael' },
    adoptedBy: null,
    createdAt: '2026-11-20T12:00:00.000Z',
    updatedAt: '2026-11-20T12:00:00.000Z',
    ...changes,
  }
}

// Renders a component with the same providers the real app uses:
// Material UI theme, the signed-in user (AuthContext) and React Router.
export function renderWithProviders(
  ui: ReactElement,
  { session = null, route = '/' }: { session?: Session | null; route?: string } = {},
) {
  const auth: AuthState = {
    session,
    isSignedIn: session !== null,
    login: vi.fn(),
    logout: vi.fn(async () => {}),
    updateUser: vi.fn(),
  }

  const result = render(
    <ThemeProvider theme={theme}>
      <AuthContext.Provider value={auth}>
        <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
      </AuthContext.Provider>
    </ThemeProvider>,
  )

  return { ...result, auth }
}
