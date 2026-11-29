/**
 * بيانات الصفحة الوصفية — العنوان والوصف وبطاقات المشاركة.
 * تُطبَّق في المتصفح عند فتح الصفحة، وتُحدَّث عند تبديل اللغة.
 *
 * العنوان النهائي لا يتكرر: لو كان العنوان يحتوي اسم المنصة أصلاً لا نضيفه مرة
 * ثانية، ويمكن تمرير عنوان كامل جاهز عبر full:true (صفحات الألعاب).
 */
import { useEffect } from 'react'

const BRAND = 'King Game'
const BRAND_ALT = 'كينغ للألعاب'

function upsertMeta(selector, attrs) {  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    document.head.appendChild(el)
  }
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
}

function upsertLink(rel, href) {
  let el = document.head.querySelector('link[rel="' + rel + '"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * يزيل تكرار اسم المنصة داخل العنوان الواحد: "King Game · King Game" ← "King Game".
 * يفصل على الفواصل الشائعة ويحتفظ بأول ظهور لكل مقطع، بنفس الفاصل الأصلي.
 */
function dedupeSegments(text) {
  const tokens = String(text).split(/\s*([·|—–])\s*/)
  const out = []
  const seen = new Set()
  let sep = ''
  for (let i = 0; i < tokens.length; i++) {
    if (i % 2 === 1) {
      sep = tokens[i]
      continue
    }
    const seg = tokens[i].trim()
    if (!seg) continue
    const key = seg.toLowerCase()
    if (seen.has(key)) {
      sep = ''
      continue
    }
    seen.add(key)
    if (out.length) out.push(sep || '·')
    out.push(seg)
    sep = ''
  }
  return out.join(' ').trim()
}

export function composeTitle(title, full) {
  const clean = String(title || '').trim()
  if (!clean) return BRAND
  const deduped = dedupeSegments(clean)
  if (full) return deduped
  const lower = deduped.toLowerCase()
  if (lower.includes(BRAND.toLowerCase()) || deduped.includes(BRAND_ALT)) return deduped
  return deduped + ' · ' + BRAND
}

export function usePageMeta({ title, description, image, full = false }) {
  useEffect(() => {
    const base = (import.meta.env.VITE_APP_URL || window.location.origin || '').replace(/\/+$/, '')
    const finalTitle = composeTitle(title, full)
    try {
      document.title = finalTitle
      if (description) {
        upsertMeta('meta[name="description"]', { name: 'description', content: description })
        upsertMeta('meta[property="og:description"]', { property: 'og:description', content: description })
        upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description })
      }
      upsertMeta('meta[property="og:title"]', { property: 'og:title', content: finalTitle })
      upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: finalTitle })
      upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' })
      upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: image ? 'summary_large_image' : 'summary' })
      if (image) {
        upsertMeta('meta[property="og:image"]', { property: 'og:image', content: image })
        upsertMeta('meta[name="twitter:image"]', { property: 'twitter:image', content: image })
      }
      if (base) upsertLink('canonical', base + window.location.hash)
    } catch {
      /* لا نوقف الصفحة بسبب بيانات وصفية */
    }
  }, [title, description, image, full])
}

export default usePageMeta
