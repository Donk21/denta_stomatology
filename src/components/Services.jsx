import { useRef, useState } from 'react'
import { SERVICES } from '../data.js'
import Icon from './Icon.jsx'
import SectionHead from './SectionHead.jsx'

export default function Services({ onOpen }) {
  // На телефоне сначала видны только первые карточки, остальные — по кнопке
  const [expanded, setExpanded] = useState(false)
  const sectionRef = useRef(null)

  const toggle = () => {
    if (expanded) sectionRef.current.scrollIntoView({ behavior: 'smooth' })
    setExpanded(!expanded)
  }

  return (
    <section className="section section--tint" id="services" ref={sectionRef}>
      <div className="container">
        <SectionHead
          eyebrow="Услуги"
          title="Услуги и цены"
          text="Цены — ориентир. Точную стоимость врач фиксирует в плане лечения после бесплатной консультации."
        />
        <div className={`grid grid--3 services__grid ${expanded ? 'is-expanded' : ''}`} id="services-list">
          {SERVICES.map((s) => (
            <button className="card service" key={s.id} onClick={() => onOpen(s)}>
              <h3>{s.title}</h3>
              <p>{s.short}</p>
              <div className="service__foot">
                <span className="service__price">{s.price}</span>
                <span className="service__more" aria-hidden="true">
                  <Icon name="arrow" size={16} />
                </span>
              </div>
            </button>
          ))}
        </div>
        <button
          className="btn btn--ghost btn--block services__toggle"
          onClick={toggle}
          aria-expanded={expanded}
          aria-controls="services-list"
        >
          {expanded ? 'Свернуть' : `Показать все услуги (${SERVICES.length})`}
        </button>
      </div>
    </section>
  )
}
