const YEAR = new Date().getFullYear()

export default function Footer({ onPrivacy }) {
  return (
    <footer className="footer">
      <div className="container footer__meta">
        <span>© {YEAR} Стоматология «Denta»</span>
        <button className="link" onClick={onPrivacy}>
          Политика конфиденциальности
        </button>
        <span>Имеются противопоказания. Необходима консультация специалиста.</span>
      </div>
    </footer>
  )
}
