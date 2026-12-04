import { useCallback, useEffect, useRef, useState } from 'react'
import { DOCTORS } from '../data.js'
import Icon from './Icon.jsx'
import SectionHead from './SectionHead.jsx'

export default function Doctors({ onBook }) {
  const trackRef = useRef(null)
  const [perView, setPerView] = useState(2)
  const [page, setPage] = useState(0)

  const pages = Math.max(1, Math.ceil(DOCTORS.length / perView))

  // Сколько карточек влезает и на какой «странице» сейчас прокрутка
  const sync = useCallback(() => {
    const track = trackRef.current
    const slide = track?.firstElementChild
    if (!track || !slide) return
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0
    const step = slide.offsetWidth + gap
    const visible = Math.max(1, Math.round((track.clientWidth + gap) / step))
    const total = Math.ceil(DOCTORS.length / visible)
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2
    setPerView(visible)
    setPage(atEnd ? total - 1 : Math.round(track.scrollLeft / (step * visible)))
  }, [])

  useEffect(() => {
    const track = trackRef.current
    sync()
    track.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => {
      track.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [sync])

  const goTo = (p) => {
    const track = trackRef.current
    const target = track.children[Math.min(p * perView, DOCTORS.length - 1)]
    track.scrollTo({ left: target.offsetLeft - track.offsetLeft, behavior: 'smooth' })
  }

  return (
    <section className="section" id="doctors">
      <div className="container">
        <div className="doctors__head">
          <SectionHead
            eyebrow="Команда"
            title="Наши врачи"
            text="Регулярно повышаем квалификацию на курсах в России и Европе."
          />
          {pages > 1 && (
            <div className="slider-nav">
              <button
                className="slider-nav__btn slider-nav__btn--prev"
                onClick={() => goTo(page - 1)}
                disabled={page === 0}
                aria-label="Предыдущие врачи"
              >
                <Icon name="arrow" size={20} />
              </button>
              <button
                className="slider-nav__btn"
                onClick={() => goTo(page + 1)}
                disabled={page >= pages - 1}
                aria-label="Следующие врачи"
              >
                <Icon name="arrow" size={20} />
              </button>
            </div>
          )}
        </div>

        <div className="doctors__track" ref={trackRef} role="region" aria-label="Врачи клиники" tabIndex={0}>
          {DOCTORS.map((d) => (
            <article className="card doctor" key={d.name}>
              <div className="doctor__media">
                {d.photo ? (
                  <img
                    className="doctor__photo"
                    src={d.photo}
                    alt={`${d.name}, ${d.role.toLowerCase()}`}
                    loading="lazy"
                  />
                ) : (
                  <div className="doctor__placeholder" aria-hidden="true">
                    <svg className="doctor__silhouette" viewBox="0 0 200 220" preserveAspectRatio="xMidYMax meet">
                      <ellipse cx="100" cy="72" rx="40" ry="46" />
                      <path d="M100 130c-52 0-88 26-96 70-2 10 2 20 12 20h168c10 0 14-10 12-20-8-44-44-70-96-70z" />
                    </svg>
                  </div>
                )}
              </div>
              <div className="doctor__body">
                <h3>{d.name}</h3>
                <p className="doctor__role">{d.role}</p>
                <p className="doctor__exp">Стаж {d.experience} лет</p>
                <p className="doctor__about">{d.about}</p>
                <div className="tags">
                  {d.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                <button className="btn btn--ghost btn--sm doctor__btn" onClick={() => onBook()}>
                  Записаться к врачу
                </button>
              </div>
            </article>
          ))}
        </div>

        {pages > 1 && (
          <div className="slider-dots">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                className={`slider-dots__dot ${i === page ? 'is-active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Страница ${i + 1} из ${pages}`}
                aria-current={i === page ? 'true' : undefined}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
