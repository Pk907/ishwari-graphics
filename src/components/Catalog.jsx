import { useEffect, useRef, useState } from 'react'
import { waLink } from '../config'
import { HASH, KINDS, closeCatalog, enquire, kindOf, loadCards, rs } from '../lib/cards'
import { lockScroll } from '../lib/motion'
import { Arrow, Close } from './ui'

// Wedding catalogue at /#/cards/<kind>: browse cards, biodata and websites, pick some, send the order to WhatsApp.
const EMPTY = { name: '', phone: '', date: '', town: '', details: '' }

function orderText(lines, total, f) {
  return [
    'नवीन ऑर्डर (वेबसाइट कॅटलॉग)',
    ...lines.map(({ c, qty }, i) => `${i + 1}) ${kindOf(c.kind)[1]} ${c.code}${c.title ? ` (${c.title})` : ''} × ${qty} ${kindOf(c.kind)[2]} @ ${rs(c.price)} = ${rs(c.price * qty)}\n   ${c.link || c.image}`),
    `अंदाजे एकूण: ${rs(total)}`,
    f.date && `लग्नाची तारीख: ${f.date}`,
    f.town && `गाव / शहर: ${f.town}`,
    f.details && `तपशील: ${f.details}`,
    f.name && `नाव: ${f.name}`,
    f.phone && `फोन: ${f.phone}`,
  ].filter(Boolean).join('\n')
}

export default function Catalog() {
  const [hash, setHash] = useState(location.hash)
  const [cards, setCards] = useState(null)
  const [error, setError] = useState('')
  const [picked, setPicked] = useState({}) // card id -> quantity as typed (may be '' while editing)
  const [tries, setTries] = useState(0)
  const [q, setQ] = useState('')
  const [zoom, setZoom] = useState(null)
  const [checkout, setCheckout] = useState(false)
  const [f, setF] = useState(EMPTY)
  const closeBtn = useRef(null)

  useEffect(() => {
    const sync = () => setHash(location.hash)
    addEventListener('hashchange', sync)
    return () => removeEventListener('hashchange', sync)
  }, [])

  const open = hash.startsWith(HASH)
  const kind = kindOf(hash.split('/')[2])[0]
  const close = () => { closeCatalog(); setHash(location.hash) }
  const showKind = (k) => { history.replaceState(null, '', `${HASH}/${k}`); setHash(location.hash) }

  useEffect(() => {
    if (!open) return
    lockScroll(true)
    closeBtn.current?.focus()
    return () => lockScroll(false)
  }, [open])

  useEffect(() => {
    if (!open) return
    const esc = (e) => { if (e.key === 'Escape') zoom ? setZoom(null) : close() }
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  })

  // fetched once, the first time the catalogue opens, so the home page never downloads it
  useEffect(() => {
    if (!open || cards) return
    let live = true
    loadCards()
      .then((d) => live && setCards(d))
      .catch(() => live && setError('डिझाइन लोड झाले नाहीत. थोड्या वेळाने पुन्हा प्रयत्न करा.'))
    return () => { live = false }
  }, [open, cards, tries])

  if (!open) return null

  const toggle = (c) => setPicked(({ [c.id]: had, ...rest }) => (had === undefined ? { ...rest, [c.id]: c.minQty } : rest))
  const lines = (cards || []).filter((c) => c.id in picked).map((c) => ({ c, qty: +picked[c.id] || 0 }))
  const total = lines.reduce((s, { c, qty }) => s + c.price * qty, 0)
  const term = q.trim().toLowerCase()
  const shown = (cards || []).filter((c) => c.kind === kind && (!term || `${c.code} ${c.title} ${c.tag}`.toLowerCase().includes(term)))
  const set = (e) => setF({ ...f, [e.target.name]: e.target.value })
  const submit = (e) => { e.preventDefault(); window.open(waLink(orderText(lines, total, f)), '_blank', 'noopener') }

  return (
    <div className="cat" role="dialog" aria-modal="true" aria-labelledby="cat-title" data-lenis-prevent>
      <header className="cat-head">
        {checkout
          ? <button className="cat-back" onClick={() => setCheckout(false)}>← डिझाइन बदला</button>
          : <h2 id="cat-title">{kindOf(kind)[1]} कॅटलॉग</h2>}
        {!checkout && cards?.length > 0 && (
          <input className="cat-search" type="search" value={q} onChange={(e) => setQ(e.target.value)}
            placeholder="डिझाइन नंबर / नाव शोधा" aria-label="डिझाइन शोधा" />
        )}
        <button className="cat-x" ref={closeBtn} onClick={close} aria-label="कॅटलॉग बंद करा"><Close /></button>
      </header>

      {!checkout && (
        <div className="filters cat-tabs" role="group" aria-label="प्रकार निवडा">
          {KINDS.map(([k, title]) => (
            <button key={k} aria-pressed={k === kind} onClick={() => showKind(k)}>
              {title}{cards && <sup>{cards.filter((c) => c.kind === k).length}</sup>}
            </button>
          ))}
        </div>
      )}

      {checkout ? (
        <form className="form cat-checkout" onSubmit={submit}>
          <h2 id="cat-title" className="cat-h">ऑर्डर तपासा</h2>
          <ul className="cat-lines">
            {lines.map(({ c, qty }) => (
              <li key={c.id}>
                <img src={c.thumb} alt="" width={c.width} height={c.height} />
                <div><b>{c.code}</b>{c.title && <span>{c.title}</span>}<small>{rs(c.price)} / {kindOf(c.kind)[2]} · किमान {c.minQty}</small></div>
                <label>संख्या
                  <input type="number" min={c.minQty} step="1" value={picked[c.id]} required
                    onChange={(e) => setPicked({ ...picked, [c.id]: e.target.value })} />
                </label>
                <b className="cat-sub">{rs(c.price * qty)}</b>
                <button className="cat-rm" type="button" onClick={() => toggle(c)} aria-label={`${c.code} काढा`}><Close /></button>
              </li>
            ))}
          </ul>
          <p className="cat-total">अंदाजे एकूण <b>{rs(total)}</b></p>
          <div className="row">
            <label>नाव<input name="name" value={f.name} onChange={set} required autoComplete="name" /></label>
            <label>फोन<input name="phone" value={f.phone} onChange={set} type="tel" required pattern="[0-9+ ]{10,14}" autoComplete="tel" /></label>
          </div>
          <div className="row">
            <label>लग्नाची तारीख<input name="date" value={f.date} onChange={set} type="date" /></label>
            <label>गाव / शहर<input name="town" value={f.town} onChange={set} autoComplete="address-level2" /></label>
          </div>
          <label>तपशील<textarea name="details" value={f.details} onChange={set} rows={2} placeholder="वधू-वरांची नावे, मजकूर, रंग, इतर सूचना" /></label>
          <p className="cat-note">* अंदाजे दर. अंतिम दर कागद, छपाई आणि संख्येनुसार ठरतो. तुमच्या मंजुरीशिवाय प्रिंटिंग होत नाही.</p>
          <button className="btn btn-main" type="submit" disabled={!lines.length}>WhatsApp वर ऑर्डर पाठवा <Arrow /></button>
        </form>
      ) : (
        <div className="cat-body">
          {error ? <p className="cat-msg" role="alert">{error} <button className="btn btn-ghost" onClick={() => { setError(''); setTries(tries + 1) }}>पुन्हा प्रयत्न करा</button></p>
            : !cards ? <p className="cat-msg" role="status">डिझाइन लोड होत आहेत…</p>
              : !shown.length ? <p className="cat-msg">{term ? `“${q}” शी जुळणारे डिझाइन नाही.` : 'अजून डिझाइन जोडलेले नाहीत. WhatsApp वर विचारा, आम्ही नमुने पाठवू.'}</p>
                  : (
                    <ul className="cat-grid">
                      {shown.map((c) => (
                        <li key={c.id} className={c.id in picked ? 'on' : ''}>
                          <button className="cat-img" onClick={() => setZoom(c)} aria-label={`${c.code} मोठे पहा`}>
                            <img src={c.thumb} alt={c.title || c.code} width={c.width} height={c.height} loading="lazy" decoding="async" />
                          </button>
                          <div className="cat-info">
                            <b>{c.code}</b>{c.title && <span>{c.title}</span>}
                            {c.tag && <small>{c.tag}</small>}
                            {c.price != null && <span className="cat-price">{rs(c.price)} <small>/ {kindOf(c.kind)[2]}{c.minQty > 1 && ` · किमान ${c.minQty}`}</small></span>}
                            {c.link && <a className="cat-live" href={c.link} target="_blank" rel="noopener">वेबसाइट पहा ↗</a>}
                          </div>
                          {c.kind === 'website'
                            ? <button className="cat-pick" onClick={() => enquire(c)}>WhatsApp वर चौकशी करा</button>
                            : (
                              <button className="cat-pick" aria-pressed={c.id in picked} onClick={() => toggle(c)}>
                                {c.id in picked ? '✓ निवडले' : 'निवडा'}
                              </button>
                            )}
                        </li>
                      ))}
                    </ul>
                  )}
        </div>
      )}

      {!checkout && lines.length > 0 && (
        <div className="cat-bar" aria-live="polite">
          <span><b>{lines.length}</b> डिझाइन निवडले · अंदाजे <b>{rs(total)}</b></span>
          <button className="btn btn-main" onClick={() => setCheckout(true)}>पुढे जा <Arrow /></button>
        </div>
      )}

      {zoom && (
        <div className="cat-zoom" onMouseDown={(e) => e.target === e.currentTarget && setZoom(null)}>
          <img src={zoom.image} alt={zoom.title || zoom.code} width={zoom.width} height={zoom.height} />
          <div className="cat-zoom-bar">
            <span><b>{zoom.code}</b>{zoom.price != null && ` · ${rs(zoom.price)} / ${kindOf(zoom.kind)[2]}`}</span>
            {zoom.link && <a className="btn btn-ghost cat-live" href={zoom.link} target="_blank" rel="noopener">वेबसाइट पहा ↗</a>}
            {zoom.kind === 'website'
              ? <button className="btn btn-main" onClick={() => enquire(zoom)}>चौकशी करा</button>
              : <button className="btn btn-main" aria-pressed={zoom.id in picked} onClick={() => toggle(zoom)}>{zoom.id in picked ? '✓ निवडले' : 'निवडा'}</button>}
            <button className="cat-x" onClick={() => setZoom(null)} aria-label="बंद करा"><Close /></button>
          </div>
        </div>
      )}
    </div>
  )
}
