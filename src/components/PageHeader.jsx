import Badge from './Badge.jsx'

export default function PageHeader({ eyebrow, title, desc }) {
  return (
    <header className="page-header">
      <div className="page-header-glow" aria-hidden="true" />
      {eyebrow && <Badge>{eyebrow}</Badge>}
      <h1 className="display">{title}</h1>
      {desc && <p className="page-desc">{desc}</p>}
    </header>
  )
}
