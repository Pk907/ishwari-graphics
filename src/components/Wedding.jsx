import { useEffect, useState } from 'react'
import { waLink } from '../config'
import { KINDS, enquire, loadCards, openCatalog, rs } from '../lib/cards'
import { Arrow, SecHead } from './ui'

// Home-page preview of the wedding catalogue: a few items of each kind; "सर्व पहा" opens the full catalogue on that kind.
export default function Wedding() {
  const [cards, setCards] = useState(null)
  useEffect(() => { loadCards().then(setCards, () => setCards([])) }, [])

  return (
    <section className="wed" id="wedding">
      <SecHead title={['लग्नासाठी', 'सगळं इथे']}>
        <p>पत्रिका, बायोडाटा आणि लग्नाची वेबसाइट. डिझाइन पहा, दर तपासा आणि थेट WhatsApp वर ऑर्डर करा.</p>
      </SecHead>
      {KINDS.map(([kind, title, unit]) => {
        const list = (cards || []).filter((c) => c.kind === kind)
        return (
          <div className="wed-row" key={kind}>
            <div className="wed-head">
              <h3>{title}{list.length > 0 && <sup>{list.length}</sup>}</h3>
              <button className="btn btn-ghost" onClick={() => openCatalog(kind)}>सर्व पहा <Arrow /></button>
            </div>
            {cards && !list.length && (
              <p className="wed-empty">नवीन नमुने लवकरच. <a href={waLink(`नमस्कार, मला ${title} चे नमुने पाहायचे आहेत.`)} target="_blank" rel="noopener">WhatsApp वर नमुने मागवा</a></p>
            )}
            {list.length > 0 && (
              <ul className="wed-strip">
                {list.slice(0, 4).map((c) => (
                  <li key={c.id}>
                    <button className="cat-img" onClick={() => openCatalog(kind)} aria-label={`${c.code} पहा`}>
                      <img src={c.thumb} alt={c.title || c.code} width={c.width} height={c.height} loading="lazy" decoding="async" />
                    </button>
                    <b>{c.code}</b>{c.title && <span>{c.title}</span>}
                    <span className="cat-price">{rs(c.price)} <small>/ {unit}</small></span>
                    {c.link && <a className="cat-live" href={c.link} target="_blank" rel="noopener">वेबसाइट पहा ↗</a>}
                    {kind === 'website' && <button className="btn btn-ghost wed-ask" onClick={() => enquire(c)}>WhatsApp वर चौकशी करा</button>}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )
      })}
    </section>
  )
}
