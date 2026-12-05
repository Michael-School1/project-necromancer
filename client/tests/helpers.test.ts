import { describe, expect, it } from 'vitest'
import { authenticate, clearSession, getSession } from '../src/lib/auth-helper'
import { splitTech } from '../src/lib/format'
import { makeSession } from './test-utils'

describe('auth-helper', () => {
  it('saves, reads and clears the signed-in user', () => {
    expect(getSession()).toBeNull()
    authenticate(makeSession('Michael'))
    expect(getSession()?.user.name).toBe('Michael')
    clearSession()
    expect(getSession()).toBeNull()
  })
})

describe('splitTech', () => {
  it('turns a comma list into clean items', () => {
    expect(splitTech(' React, Node ,, MongoDB ')).toEqual(['React', 'Node', 'MongoDB'])
  })
})
