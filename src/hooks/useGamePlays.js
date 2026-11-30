import { useEffect, useMemo, useState } from 'react'
import { bumpPlayCount, readLocalPlays } from '../lib/backend'
import { getSupabase, supabaseConfigured } from '../lib/supabaseClient'

export const PLAYS_COLLECTION = 'game_plays'

export async function bumpPlay(key) {
  if (!key) return
  await bumpPlayCount(key)
}

export function usePlays() {
  const [map, setMap] = useState(() => readLocalPlays())
  useEffect(() => {
    let alive = true
    if (!supabaseConfigured()) return () => { alive = false }
    getSupabase()
      .from('game_plays')
      .select('game_id,plays')
      .then(({ data }) => {
        if (!alive || !Array.isArray(data)) return
        const m = { ...readLocalPlays() }
        for (const r of data) m[r.game_id] = Number(r.plays) || 0
        setMap(m)
      })
      .catch(() => {})
    return () => { alive = false }
  }, [])
  return useMemo(() => map, [map])
}
