import { API_URL } from './api'

// Wedding catalogue: cards, biodata and invite websites, shown on the home page and at /#/cards/<kind>.
// [kind, heading, unit]; kinds match WeddingCard.KINDS in the backend
export const KINDS = [['card', 'लग्नपत्रिका', 'कार्ड'], ['biodata', 'बायोडाटा', 'प्रत'], ['website', 'वेडिंग वेबसाइट', 'वेबसाइट']]
export const kindOf = (id) => KINDS.find(([k]) => k === id) || KINDS[0]
export const rs = (n) => `₹${n.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`

// Opened with buttons, not <a href="#/cards">: Lenis treats '#…' links as scroll targets and "#/cards" isn't a valid selector.
export const HASH = '#/cards'
let pushed = false // opened from a button on this page, so closing can step back instead of leaving the site
export const openCatalog = (kind = 'card') => { pushed = true; location.hash = `${HASH}/${kind}` }
export function closeCatalog() {
  if (pushed) { pushed = false; history.back() } else history.replaceState(null, '', location.pathname + location.search)
}

let request // one request per page load, shared by the home section and the catalogue; retried after a failure
export const loadCards = () => (request ||= fetch(`${API_URL}/api/cards/`)
  .then((r) => { if (!r.ok) throw new Error(r.status); return r.json() })
  .then((d) => d.cards)
  .catch((e) => { request = null; throw e }))
