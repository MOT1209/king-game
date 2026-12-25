// Where to go after signing in, when a page sent the person to /login.
// Only the pages below may be a target, so a link cannot redirect elsewhere.
const KEY = 'king:returnTo'
const ALLOWED = /^\/(?:connect|dev|oauth\/consent\?authorization_id=[A-Za-z0-9_-]{1,200})$/

export function setReturnTo(path) {
  try {
    if (ALLOWED.test(path)) sessionStorage.setItem(KEY, path)
  } catch {}
}

/** The stored page, once; '/profile' when there is none. */
export function takeReturnTo() {
  try {
    const path = sessionStorage.getItem(KEY) || ''
    sessionStorage.removeItem(KEY)
    if (ALLOWED.test(path)) return path
  } catch {}
  return '/profile'
}
