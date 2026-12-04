// Знак клиники: зуб с листком, в фирменном хвойном цвете. Вектор — чёткий на любом экране и без фоновой подложки.
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className="logo__mark">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M24 8c-3 0-5-2-9-2C9 6 5 10 5 17c0 6 3 9 4 14 1 6 2 13 6 13 3 0 3-6 4-10 1-3 2-5 5-5s4 2 5 5c1 4 1 10 4 10 4 0 5-7 6-13 1-5 4-8 4-14 0-7-4-11-10-11-4 0-6 2-9 2zM30 12c-6 0-10 4-11 9 3-2 5-2 7-3 3-1 4-3 4-6z"
      />
    </svg>
  )
}

export default function Logo() {
  return (
    <span className="logo">
      <LogoMark />
      <span className="logo__word">Denta</span>
    </span>
  )
}
