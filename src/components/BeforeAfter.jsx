import { useState } from 'react'
import Smile from './Smile.jsx'

// Если у кейса есть beforePhoto и afterPhoto — показываем реальные фото,
// иначе схематичную иллюстрацию с честной пометкой «Иллюстрация».
export default function BeforeAfter({ item }) {
  const [pos, setPos] = useState(50)
  const hasPhotos = Boolean(item.beforePhoto && item.afterPhoto)

  return (
    <figure className="ba">
      <div className="ba__frame" style={{ '--pos': `${pos}%` }}>
        <div className="ba__layer">
          {hasPhotos ? (
            <img className="ba__img" src={item.afterPhoto} alt="" loading="lazy" />
          ) : (
            <Smile {...item.after} />
          )}
        </div>
        <div className="ba__layer ba__layer--before">
          {hasPhotos ? (
            <img className="ba__img" src={item.beforePhoto} alt="" loading="lazy" />
          ) : (
            <Smile {...item.before} />
          )}
        </div>
        <span className="ba__label ba__label--left">До</span>
        <span className="ba__label ba__label--right">После</span>
        {!hasPhotos && <span className="ba__note">Иллюстрация</span>}
        <div className="ba__handle" aria-hidden="true" />
        <input
          className="ba__range"
          type="range"
          min="0"
          max="100"
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Сравнение до и после: ${item.title}`}
        />
      </div>
      <figcaption>
        <strong>{item.title}</strong>
        <span>{item.note}</span>
      </figcaption>
    </figure>
  )
}
