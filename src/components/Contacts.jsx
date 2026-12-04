import { CLINIC } from '../data.js'
import Icon from './Icon.jsx'
import SectionHead from './SectionHead.jsx'

const [LON, LAT] = CLINIC.coords
// Карта OpenStreetMap: без рекламных баннеров, которые встраивает виджет Яндекса
const MAP_SRC = `https://www.openstreetmap.org/export/embed.html?bbox=${LON - 0.006}%2C${LAT - 0.0025}%2C${LON + 0.006}%2C${LAT + 0.0025}&layer=mapnik&marker=${LAT}%2C${LON}`
const YANDEX_ROUTE = `https://yandex.ru/maps/?rtext=~${LAT}%2C${LON}&rtt=auto`
const YANDEX_PLACE = `https://yandex.ru/maps/?pt=${LON}%2C${LAT}&z=17&l=map`

export default function Contacts({ onBook }) {
  const messengers = [
    CLINIC.telegram && { label: 'Telegram', href: CLINIC.telegram },
    CLINIC.whatsapp && { label: 'WhatsApp', href: CLINIC.whatsapp },
  ].filter(Boolean)

  return (
    <section className="section" id="contacts">
      <div className="container">
        <SectionHead eyebrow="Контакты" title="Ждём вас в клинике" />
        <div className="contacts">
          <div className="card contacts__info">
            <div className="contacts__row">
              <Icon name="map" />
              <div>
                <strong>{CLINIC.address}</strong>
                <span>{CLINIC.metro}</span>
                <a className="link contacts__route" href={YANDEX_ROUTE} target="_blank" rel="noopener noreferrer">
                  Построить маршрут
                </a>
              </div>
            </div>
            <div className="contacts__row">
              <Icon name="phone" />
              <div>
                <a href={CLINIC.phoneHref}>
                  <strong>{CLINIC.phone}</strong>
                </a>
                <span>Ответим на вопросы и запишем на приём</span>
              </div>
            </div>
            {messengers.length > 0 && (
              <div className="contacts__row">
                <Icon name="chat" />
                <div>
                  <strong>Напишите нам</strong>
                  <span className="contacts__messengers">
                    {messengers.map((m) => (
                      <a key={m.label} className="link" href={m.href} target="_blank" rel="noopener noreferrer">
                        {m.label}
                      </a>
                    ))}
                  </span>
                </div>
              </div>
            )}
            <div className="contacts__row">
              <Icon name="mail" />
              <div>
                <a href={`mailto:${CLINIC.email}`}>
                  <strong>{CLINIC.email}</strong>
                </a>
              </div>
            </div>
            <div className="contacts__row">
              <Icon name="clock" />
              <div>
                {CLINIC.hours.map((h) => (
                  <span key={h.days}>
                    <b>{h.days}:</b> {h.time}
                  </span>
                ))}
              </div>
            </div>
            <button className="btn btn--primary btn--block" onClick={() => onBook()}>
              Записаться на приём
            </button>
          </div>
          <div className="contacts__map">
            <iframe title="Карта проезда к клинике" src={MAP_SRC} loading="lazy" />
            <a className="contacts__map-link" href={YANDEX_PLACE} target="_blank" rel="noopener noreferrer">
              Открыть в Яндекс Картах
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
