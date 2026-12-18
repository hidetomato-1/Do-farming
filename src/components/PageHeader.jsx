export default function PageHeader({ emoji, eyebrow, title, desc }) {
  return (
    <header className="page-header">
      {emoji && <span className="page-emoji" aria-hidden="true">{emoji}</span>}
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="display">{title}</h1>
      {desc && <p className="page-desc">{desc}</p>}
    </header>
  )
}
