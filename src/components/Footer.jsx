import { CLINIC } from '../data.js'

const YEAR = new Date().getFullYear()

export default function Footer({ onPrivacy }) {
  return (
    <footer className="footer">
      <div className="container footer__meta">
        <span>© {YEAR} Стоматология «Denta»</span>
        <span>{CLINIC.address}</span>
        <a href={CLINIC.phoneHref}>{CLINIC.phone}</a>
        <button className="link" onClick={onPrivacy}>
          Политика конфиденциальности
        </button>
      </div>
      {(CLINIC.legalName || CLINIC.license) && (
        <div className="container footer__legal">
          {[CLINIC.legalName, CLINIC.license].filter(Boolean).join(' · ')}
        </div>
      )}
      <div className="container footer__warning">Имеются противопоказания. Необходима консультация специалиста.</div>
    </footer>
  )
}
