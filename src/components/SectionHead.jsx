export default function SectionHead({ eyebrow, title, text, center = false }) {
  return (
    <div className={`section-head ${center ? 'section-head--center' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}
