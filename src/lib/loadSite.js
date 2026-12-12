import { C, WORK, SERVICES, PRICES, REVIEWS, STATS, STEPS, INSTAGRAM } from '../data'
import { SITE } from '../config'
import { getSupabaseClient, PORTFOLIO_BUCKET, PORTFOLIO_TABLE } from './supabase'
import { API_URL } from './api'

const COLORS = [C.saf, C.mag, C.blue, C.green, C.maroon, '#0891b2']

// Replace a placeholder list in place (components import the array itself), only when the admin has entered some.
const fill = (target, rows) => rows?.length && target.splice(0, target.length, ...rows)

// Overwrites the placeholder content in data.js / config.js with the Django admin's content.
// If the backend is down or empty the site keeps rendering the placeholders.
// Both requests run at the same time, each capped at 3s, so a slow one (Render waking up) no longer delays the other.
export async function loadSite() {
  const [d, projects] = await Promise.all([fetchSite(), fetchPortfolio()])

  if (d) {
    if (d.settings) Object.entries(d.settings).forEach(([k, v]) => { if (v) SITE[k] = v })
    fill(WORK, d.posters.map((p) => ({ t: p.title, cat: p.category, tag: p.tag, img: p.image, r: `${p.width}/${p.height}` })))
    fill(SERVICES, d.services.map((s) => ({ id: s.demo || s.id, c: s.color, title: s.title, en: s.en, items: s.items })))
    fill(PRICES, d.prices.map((p) => ({ v: p.item, p: p.price })))
    fill(REVIEWS, d.reviews.map((r, i) => ({ n: r.name, c: COLORS[i % COLORS.length], w: r.when, t: r.text })))
    fill(STEPS, d.steps.map((s) => ({ b: s.title, p: s.text })))
    fill(INSTAGRAM, d.instagram.map((x) => ({ t: x.caption, img: x.image, link: x.link })))
    fill(STATS, d.stats.map((s) => ({ b: s.value, em: s.suffix, s: s.label })))
  }
  // Supabase portfolio images win over the admin's posters, as before
  fill(WORK, projects)
}

async function fetchSite() {
  try {
    // short: the real business details are already in config.js, so a sleeping backend only costs 1.5s
    const r = await fetch(`${API_URL}/api/site/`, { signal: AbortSignal.timeout(1500) })
    if (r.ok) return await r.json()
    console.error(`Site content request failed (${r.status}).`)
  } catch (error) {
    console.error('Site content request failed:', error)
  }
}

async function fetchPortfolio() {
  try {
    const supabase = getSupabaseClient()
    if (!supabase) return

    const { data, error } = await supabase
      .from(PORTFOLIO_TABLE)
      .select('id, title, description, image_path, category, display_order')
      .eq('is_visible', true)
      .order('display_order', { ascending: true })
      .order('created_at', { ascending: true })
      .abortSignal(AbortSignal.timeout(2500)) // usually answers in ~1s

    if (error) throw error

    return data.map((image) => ({
      id: image.id,
      t: image.title,
      description: image.description || '',
      cat: image.category || 'Other',
      tag: '',
      img: supabase.storage.from(PORTFOLIO_BUCKET).getPublicUrl(image.image_path).data.publicUrl,
      r: '3/4',
    }))
  } catch (error) {
    console.error('Portfolio images could not be loaded from Supabase:', error)
  }
}
