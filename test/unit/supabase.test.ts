import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const createClient = vi.hoisted(() => vi.fn())

vi.mock('@supabase/supabase-js', () => ({ createClient }))

const load = () => import('../../luxe-estate/lib/supabase')

describe('supabase client', () => {
  beforeEach(() => {
    vi.resetModules()
    createClient.mockReset()
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'http://localhost:54321')
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', 'anon-key')
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('should create the client with the public environment variables', async () => {
    const client = { id: 'client' }
    createClient.mockReturnValue(client)
    const { getSupabaseClient } = await load()

    expect(getSupabaseClient()).toBe(client)
    expect(createClient).toHaveBeenCalledWith('http://localhost:54321', 'anon-key')
  })

  it('should reuse the client between calls', async () => {
    createClient.mockReturnValue({})
    const { getSupabaseClient } = await load()

    expect(getSupabaseClient()).toBe(getSupabaseClient())
    expect(createClient).toHaveBeenCalledTimes(1)
  })

  it('should throw when the url is missing', async () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', '')
    const { getSupabaseClient } = await load()

    expect(() => getSupabaseClient()).toThrow('Missing Supabase environment variables')
    expect(createClient).not.toHaveBeenCalled()
  })

  it('should throw when the anon key is missing', async () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', '')
    const { getSupabaseClient } = await load()

    expect(() => getSupabaseClient()).toThrow('NEXT_PUBLIC_SUPABASE_ANON_KEY')
  })

  it('should bind client methods when they are read through the proxy', async () => {
    const client = {
      name: 'client',
      from(this: { name: string }, table: string) {
        return `${this.name}:${table}`
      },
    }
    createClient.mockReturnValue(client)
    const { supabase } = await load()

    const from = supabase.from

    expect(from('properties')).toBe('client:properties')
  })

  it('should expose non function properties as they are', async () => {
    createClient.mockReturnValue({ supabaseUrl: 'http://localhost:54321' })
    const { supabase } = await load()

    expect((supabase as unknown as { supabaseUrl: string }).supabaseUrl).toBe('http://localhost:54321')
  })
})
