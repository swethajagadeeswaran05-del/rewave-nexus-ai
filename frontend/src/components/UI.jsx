import { AlertCircle, ArrowRight, LoaderCircle, Sparkles } from 'lucide-react'

export function PageHeader({ eyebrow, title, description, action }) {
  return (
    <div className="page-header">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p className="page-description">{description}</p>}
      </div>
      {action && <div className="page-header-action">{action}</div>}
    </div>
  )
}

export function DemoBadge() {
  return <span className="demo-badge"><Sparkles size={13} /> Demo data</span>
}

export function SectionHeading({ title, description, action }) {
  return (
    <div className="section-heading-row">
      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  )
}

export function MetricCard({ label, value, note, icon: Icon, tone = 'sage' }) {
  return (
    <article className={`metric-card tone-${tone}`}>
      <div className="metric-top">
        <span>{label}</span>
        {Icon && <span className="metric-icon"><Icon size={18} /></span>}
      </div>
      <strong>{value}</strong>
      <small>{note}</small>
    </article>
  )
}

export function EmptyState({ icon: Icon = AlertCircle, title, description, action }) {
  return (
    <div className="empty-state">
      <span className="empty-icon"><Icon size={24} /></span>
      <h3>{title}</h3>
      <p>{description}</p>
      {action}
    </div>
  )
}

export function AsyncButton({ loading, children, ...props }) {
  return (
    <button className="button button-primary" disabled={loading || props.disabled} {...props}>
      {loading ? <LoaderCircle className="spin" size={17} /> : children}
      {!loading && <ArrowRight size={16} />}
    </button>
  )
}

export function FormError({ children }) {
  if (!children) return null
  return <p className="form-error" role="alert"><AlertCircle size={16} />{children}</p>
}
