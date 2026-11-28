import { Recycle } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Brand({ light = false }) {
  return (
    <Link className={`brand-lockup${light ? ' brand-lockup-light' : ''}`} to="/" aria-label="ReWave Nexus home">
      <span className="brand-icon"><Recycle size={20} strokeWidth={2.2} /></span>
      <span>ReWave <b>Nexus</b></span>
    </Link>
  )
}
