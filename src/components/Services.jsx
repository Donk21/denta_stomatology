import { SERVICES } from '../data.js'
import Icon from './Icon.jsx'
import SectionHead from './SectionHead.jsx'

export default function Services({ onOpen }) {
  return (
    <section className="section section--tint" id="services">
      <div className="container">
        <SectionHead
          eyebrow="Услуги"
          title="Услуги и цены"
          text="Цены — ориентир. Точную стоимость врач фиксирует в плане лечения после бесплатной консультации."
        />
        <div className="grid grid--3">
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
      </div>
    </section>
  )
}
