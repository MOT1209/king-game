// Static check of a single-file game before it is sent to review.
// It reads the text only; it never runs the game.
export const MAX_GAME_BYTES = 4 * 1024 * 1024
export const SDK_TAG = '<script src="https://kinggame.dpdns.org/sdk/king-sdk.js"></script>'

const hasSdk = (html) => /king-sdk(?:\.js)?["'?]/i.test(html) || html.includes('G.__king') || html.includes('KingGame.__king')

/** Adds the hosted SDK line when the game does not include the SDK itself. */
export function withSdk(html) {
  if (hasSdk(html)) return { html, added: false }
  if (/<head[^>]*>/i.test(html)) return { html: html.replace(/<head[^>]*>/i, (m) => `${m}\n${SDK_TAG}`), added: true }
  if (/<html[^>]*>/i.test(html)) return { html: html.replace(/<html[^>]*>/i, (m) => `${m}\n${SDK_TAG}`), added: true }
  // keep a leading doctype first, or the page falls into quirks mode
  const doctype = /^\s*<!doctype[^>]*>/i.exec(html)?.[0] || ''
  return { html: `${doctype}${doctype ? '\n' : ''}${SDK_TAG}\n${html.slice(doctype.length)}`, added: true }
}

/** Files the page loads by a relative path: they do not exist on the platform. */
function relativeFiles(html) {
  const found = new Set()
  // only real tags: strings inside scripts are not reliable
  const markup = html.replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, '$1')
  for (const m of markup.matchAll(/<(?:script|img|audio|video|source|iframe)\b[^>]*?\ssrc\s*=\s*["']([^"']+)["']/gi)) found.add(m[1].trim())
  for (const m of markup.matchAll(/<link\b[^>]*>/gi)) {
    if (/rel\s*=\s*["'](?:stylesheet|modulepreload)/i.test(m[0])) {
      const href = /\shref\s*=\s*["']([^"']+)["']/i.exec(m[0])
      if (href) found.add(href[1].trim())
    }
  }
  return [...found].filter((u) => u && !/^(?:https?:|data:|blob:|#|\/\/)/i.test(u)).slice(0, 10)
}

/** { ok, errors, warnings, sizeKB, codes }: errors block the submission; codes name them for the review agent. */
export function checkGame(input) {
  const html = String(input || '')
  const bytes = Buffer.byteLength(html, 'utf8')
  const errors = []
  const warnings = []
  const codes = []
  if (!/<!doctype html|<html|<head|<body|<script/i.test(html.slice(0, 2048))) { errors.push('This is not a complete HTML file.'); codes.push('not_html') }
  if (bytes > MAX_GAME_BYTES) codes.push('too_big')
  if (bytes > MAX_GAME_BYTES) errors.push(`The file is ${(bytes / 1048576).toFixed(1)} MB. The limit is 4 MB: compress images and sounds, or host the game and submit play_url.`)
  const missing = relativeFiles(html)
  if (missing.length) codes.push('missing_files')
  if (missing.length) errors.push(`These files are not inside the HTML and will not load: ${missing.join(', ')}. Put them inside the file.`)
  if (!hasSdk(html)) { warnings.push('King SDK is not included. It is added automatically when you submit.'); codes.push('no_sdk') }
  if (!/\.\s*(?:gameOver|score)\s*\(/.test(html)) warnings.push('The game never calls KingGame.score or KingGame.gameOver, so no results are saved. See get_sdk_guide.')
  if (/\blocalStorage\b/.test(html) && !/\.\s*save(?:Async)?\s*\(/.test(html)) warnings.push('localStorage is not kept on the platform. Save progress with KingGame.save.')
  if (!/name\s*=\s*["']viewport["']/i.test(html)) { warnings.push('No viewport meta tag: the game will look wrong on phones.'); codes.push('no_viewport') }
  if (!/touchstart|pointerdown|onclick|['"]click['"]/i.test(html)) { warnings.push('No touch or click input found: the game may not be playable on phones.'); codes.push('no_touch') }
  return { ok: errors.length === 0, errors, warnings, sizeKB: Math.round(bytes / 1024), codes }
}
