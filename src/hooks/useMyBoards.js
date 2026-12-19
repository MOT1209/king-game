import { useMemo } from 'react'
import { useGameLibrary } from './useGameStatus'
import { useAllBoards, currentIdentity, getPlayerName, isMyRow, rowOwner } from './useLeaderboard'
import { myStanding, computeBadges } from '../lib/badges'

/**
 * لوحة كل لعبة (أفضل نتيجة لكل لاعب) + ترتيبي فيها + شاراتي.
 * طلب واحد لكل لعبة، فلا تُقصى لعبة أرقامها صغيرة (المزرعة) بسبب لعبة أرقامها كبيرة.
 */
export function useMyBoards(tick = 0, perGame = 60) {
  const library = useGameLibrary()
  const keys = useMemo(() => library.map((g) => g.key), [library])
  const { boards, loading } = useAllBoards(keys, perGame, '', tick)
  const me = currentIdentity()
  const myName = getPlayerName()
  const isMine = useMemo(() => (r) => isMyRow(r, me.key, myName), [me.key, myName])
  const standing = useMemo(() => myStanding(boards, isMine), [boards, isMine])
  const summary = useMemo(() => computeBadges(standing, keys.length), [standing, keys.length])
  return { library, boards, loading, standing, isMine, ownerOf: rowOwner, ...summary }
}
