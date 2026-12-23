import { SITE, waLink } from '../config'
import { API_URL } from './api'

// Wedding catalogue: cards, biodata and invite websites, shown on the home page and at /#/cards/<kind>.
// [kind, heading, unit]; kinds match WeddingCard.KINDS in the backend
export const KINDS = [['card', 'लग्नपत्रिका', 'कार्ड'], ['biodata', 'बायोडाटा', 'प्रत'], ['website', 'वेडिंग वेबसाइट', 'वेबसाइट']]
export const kindOf = (id) => KINDS.find(([k]) => k === id) || KINDS[0]
export const rs = (n) => `₹${n.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`

// WhatsApp enquiry about one design: websites go to the website number, cards and biodata to the main number
export const enquire = (c) => window.open(waLink(
  `नमस्कार, मला ${kindOf(c.kind)[1]} ${c.code}${c.title ? ` (${c.title})` : ''} हवी आहे${c.price != null ? ` (${rs(c.price)})` : ''}. माहिती द्याल का?\n${c.link || new URL(c.image, location.href).href}`,
  c.kind === 'website' ? SITE.websiteWhatsapp || SITE.whatsapp : SITE.whatsapp), '_blank', 'noopener')

// Opened with buttons, not <a href="#/cards">: Lenis treats '#…' links as scroll targets and "#/cards" isn't a valid selector.
export const HASH = '#/cards'
let pushed = false // opened from a button on this page, so closing can step back instead of leaving the site
export const openCatalog = (kind = 'card') => { pushed = true; location.hash = `${HASH}/${kind}` }
export function closeCatalog() {
  if (pushed) { pushed = false; history.back() } else history.replaceState(null, '', location.pathname + location.search)
}

// shortcut: wedding websites and cards are hardcoded (images in public/); add new ones here, or in the admin once uploads work
// websites show no price (price: null); customers ask for it on WhatsApp
const WEBSITES = [
  ['WS-01', 'प्रतीक ❤ धनश्री', 'https://pratik-dhanashri.netlify.app/', 'pratik-dhanashri'],
  ['WS-02', 'शुभ आरंभ', 'https://beamish-sprinkles-7ff6a9.netlify.app/', 'shubh-aarambh'],
  ['WS-03', 'आरव ❤ काव्या · हिमालयन विंटर', 'https://adorable-bavarois-59dae5.netlify.app/', 'aarav-kavya'],
  ['WS-04', 'अजित ❤ नंदिनी', 'https://ajit-nandini-wedding.netlify.app/', 'ajit-nandini'],
  ['WS-05', 'मराठी पारंपरिक · शुभमंगल सावधान', 'https://marathi-traditional.netlify.app/', 'marathi-traditional'],
  ['WS-06', 'अर्जुन ❤ मीरा', 'https://lovemarriagetheme.netlify.app/', 'arjun-meera'],
  ['WS-07', 'मीरा ❤ आरव · रॉयल पीकॉक', 'https://royalpeacock.netlify.app/', 'royal-peacock'],
].map(([code, title, link, img]) => {
  const image = `/wedding-websites/${img}.webp`
  return { id: code, kind: 'website', code, title, tag: '', price: null, minQty: 1, link, image, thumb: image, width: 488, height: 650 }
})

// Hardcoded designs, one price per kind: [code, title, width, height] of public/<dir>/<code>.webp (grid uses <code>-sm.webp)
const designs = (kind, dir, price, rows) => rows.map(([code, title, width, height]) => ({
  id: code, kind, code, title, tag: '', price, minQty: 1, link: '',
  image: `/${dir}/${code}.webp`, thumb: `/${dir}/${code}-sm.webp`, width, height,
}))
const CARDS = designs('card', 'wedding-cards', 200, [
  ['WC-01', 'जांभळा मोर', 1200, 1500],
  ['WC-02', 'सस्नेह निमंत्रण · पांढरा', 1200, 1305],
  ['WC-03', 'फोटोसह · निळे आकाश', 1071, 1500],
  ['WC-04', 'फोटोसह · क्लासिक', 1200, 1200],
  ['WC-05', 'सोनेरी फ्रेम · तपकिरी', 1200, 947],
  ['WC-06', 'लाल-सोनेरी शाही', 1200, 1500],
  ['WC-07', 'गुलाबी फुलं', 1200, 1500],
  ['WC-08', 'स्क्रोल · साक्षगंध', 1200, 1361],
  ['WC-09', 'मोर व फुलं', 1200, 1500],
  ['WC-10', 'फोटोसह · पारंपरिक', 1200, 1500],
  ['WC-11', 'शाही स्क्रोल', 1200, 1500],
])
// sample biodata; the family's phone numbers are blurred in the image
const BIODATA = designs('biodata', 'wedding-biodata', 250, [
  ['BD-01', 'परिचय पत्र · फुलांची किनार', 1131, 1600],
  ['BD-02', 'BIO-DATA · जांभळी कमळं', 1280, 1600],
])
const HARDCODED = [...CARDS, ...BIODATA, ...WEBSITES]

let request // one request per page load, shared by the home section and the catalogue; retried after a failure
export const loadCards = () => (request ||= fetch(`${API_URL}/api/cards/`, { signal: AbortSignal.timeout(5000) })
  .then((r) => { if (!r.ok) throw new Error(r.status); return r.json() })
  .then((d) => [...d.cards, ...HARDCODED])
  // the hardcoded cards and websites still show when the backend is down or asleep
  .catch(() => { request = null; return HARDCODED }))
