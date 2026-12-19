// King SDK 1.3 — TypeScript types. Put next to your code, or: /// <reference path="king-sdk.d.ts" />
// The SDK itself: <script src="https://kinggame.dpdns.org/sdk/king-sdk.js"></script>
export {}

declare global {
  interface KingPlayer { name: string; signedIn: boolean }
  interface KingLeaderboardRow { rank: number; name: string; score: number; you: boolean }
  interface KingAchievement { key: string; title: string; at: string }
  type KingEvent = 'pause' | 'resume' | 'mute' | 'player' | 'connect'

  interface KingGameSDK {
    readonly version: string
    readonly player: KingPlayer | null
    readonly connected: boolean
    readonly paused: boolean
    readonly muted: boolean
    readonly sessionId: string
    readonly gameId: string | null
    readonly locale: string

    ready(info?: unknown): void
    score(n: number): void
    gameOver(n: number, meta?: Record<string, unknown>): void
    toast(text: string): void
    exit(): void
    requestFullscreen(): void
    haptic(ms?: number): void

    save(data: unknown, cb?: (ok: boolean, error: 'too_large' | 'failed' | 'offline' | null) => void): void
    load(cb: (data: unknown) => void): void
    getLeaderboard(opts: { limit?: number } | null, cb: (rows: KingLeaderboardRow[]) => void): void
    getLeaderboard(cb: (rows: KingLeaderboardRow[]) => void): void
    unlock(key: string, title?: string, cb?: (isNew: boolean) => void): void
    getAchievements(cb: (list: KingAchievement[]) => void): void

    saveAsync(data: unknown): Promise<{ ok: boolean; error: string | null }>
    loadAsync<T = unknown>(): Promise<T | null>
    getLeaderboardAsync(opts?: { limit?: number }): Promise<KingLeaderboardRow[]>
    unlockAsync(key: string, title?: string): Promise<boolean>
    getAchievementsAsync(): Promise<KingAchievement[]>

    on(event: 'mute', fn: (muted: boolean) => void): KingGameSDK
    on(event: 'player' | 'connect', fn: (player: KingPlayer | null) => void): KingGameSDK
    on(event: 'pause' | 'resume', fn: () => void): KingGameSDK
    off(event: KingEvent, fn?: (...args: any[]) => void): KingGameSDK

    /** String bridge for engines without JS callbacks */
    request(type: 'save' | 'load' | 'loadText' | 'leaderboard' | 'unlock' | 'achievements', payloadJson?: string): string
    poll(id: string): string
    nextEvent(): string
    state(): string
    call(method: 'score' | 'gameOver' | 'toast' | 'exit' | 'haptic' | 'requestFullscreen' | 'ready', argsJson?: string): boolean
  }

  interface Window { KingGame: KingGameSDK }
  const KingGame: KingGameSDK
}
