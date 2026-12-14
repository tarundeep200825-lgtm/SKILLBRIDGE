import { describe, it, expect, afterEach } from 'vitest'
import {
  requestExchange, getExchanges, getBrowseSkills, setSimulateError,
  getUnreadCount, addMySkill, getMySkills, deleteMySkill
} from '../services/mockApi'

afterEach(() => setSimulateError(false))

describe('mock API', () => {
  it('sending an exchange request adds it to Sent and creates a notification', async () => {
    const before = getUnreadCount()
    const skills = await getBrowseSkills()
    await requestExchange({ skill: skills[0], offer: 'React.js', message: 'Please teach me' })

    const exchanges = await getExchanges()
    expect(exchanges.sent[0].skill).toBe(skills[0].name)
    expect(getUnreadCount()).toBe(before + 1)
  })

  it('CRUD: add then delete a skill', async () => {
    const list = await addMySkill({ name: 'Rust', level: 'Beginner', category: 'Programming' })
    const added = list.find((s) => s.name === 'Rust')
    expect(added).toBeDefined()

    const after = await deleteMySkill(added.id)
    expect(after.find((s) => s.name === 'Rust')).toBeUndefined()
    expect((await getMySkills()).length).toBe(after.length)
  })

  it('fails when the demo error switch is on', async () => {
    setSimulateError(true)
    await expect(getBrowseSkills()).rejects.toThrow(/server/i)
  })
})
