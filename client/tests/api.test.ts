import { afterEach, describe, expect, it, vi } from 'vitest'
import { createProject, listProjects, signin } from '../src/lib/api'
import { authenticate } from '../src/lib/auth-helper'
import { makeSession } from './test-utils'

function mockFetch(body: unknown, ok = true, status = 200) {
  const fetchMock = vi.fn().mockResolvedValue({ ok, status, json: () => Promise.resolve(body) })
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

describe('api', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('gets all projects from /api/projects', async () => {
    const fetchMock = mockFetch([{ _id: '1', name: 'Space Shooter' }])
    const result = await listProjects()
    expect(result).toEqual([{ _id: '1', name: 'Space Shooter' }])
    expect(fetchMock).toHaveBeenCalledWith('/api/projects', expect.objectContaining({ method: 'GET' }))
  })

  it('adds the graveyard filters to the address', async () => {
    const fetchMock = mockFetch([])
    await listProjects({ status: 'Dead', search: 'space', tech: '', cause: 'Exams' })
    expect(fetchMock).toHaveBeenCalledWith('/api/projects?status=Dead&search=space&cause=Exams', expect.anything())
  })

  it('sends the JWT as a Bearer token when burying a project', async () => {
    authenticate(makeSession())
    const fetchMock = mockFetch({ message: 'Project buried in the graveyard.', project: {} })

    await createProject({ name: 'Space Shooter', description: 'A shooter game', repoLink: 'https://x.com', techStack: ['Unity'], causeOfDeath: 'Exams', epitaph: '' })

    const options = fetchMock.mock.calls[0][1]
    expect(options.method).toBe('POST')
    expect(options.headers.Authorization).toBe('Bearer test-token')
  })

  it('throws the error message from the server', async () => {
    mockFetch({ error: 'Invalid email or password' }, false, 401)
    await expect(signin('michael@test.com', 'wrong')).rejects.toThrow('Invalid email or password')
  })
})
