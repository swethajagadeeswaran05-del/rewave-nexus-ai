import { useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  Activity, ChevronDown, CircleHelp, ClipboardList, CreditCard, Grid2X2,
  Leaf, Menu, MessageCircle, Package, ScanLine, Search, Shirt, ShoppingBag,
  Sparkles, Store, Tags, X,
} from 'lucide-react'
import Brand from '../components/Brand.jsx'
import { useCart } from '../state/useCart.js'

const groups = [
  {
    label: 'WORKSPACE',
    links: [
      { to: '/dashboard', label: 'Overview', icon: Grid2X2 },
      { to: '/fabric-analysis', label: 'Fabric analysis', icon: ScanLine },
      { to: '/fabric-verification', label: 'Verify material', icon: Tags },
      { to: '/label-ocr', label: 'Read care label', icon: ClipboardList },
      { to: '/recommendations', label: 'Upcycle ideas', icon: Sparkles },
      { to: '/assistant', label: 'Stitching guide', icon: MessageCircle },
    ],
  },
  {
    label: 'COMMUNITY',
    links: [
      { to: '/marketplace', label: 'Marketplace', icon: Store },
      { to: '/artisan', label: 'Artisan studio', icon: Shirt },
      { to: '/traceability', label: 'Product story', icon: Package },
      { to: '/sustainability', label: 'Impact', icon: Leaf },
    ],
  },
  {
    label: 'ACCOUNT',
    links: [
      { to: '/cart', label: 'My basket', icon: ShoppingBag, cart: true },
      { to: '/orders', label: 'Orders', icon: CreditCard },
      { to: '/admin', label: 'Administration', icon: Activity },
    ],
  },
]

const pageNames = {
  '/dashboard': 'Overview',
  '/fabric-analysis': 'Fabric analysis',
  '/fabric-verification': 'Fabric verification',
  '/label-ocr': 'Textile label reader',
  '/recommendations': 'Upcycle ideas',
  '/assistant': 'Stitching guide',
  '/marketplace': 'Artisan marketplace',
  '/cart': 'My basket',
  '/orders': 'Order management',
  '/artisan': 'Artisan studio',
  '/traceability': 'Product story',
  '/sustainability': 'Sustainability',
  '/admin': 'Administration',
}

export default function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { itemCount } = useCart()
  const location = useLocation()
  const navigate = useNavigate()
  const pageTitle = location.pathname.startsWith('/products/')
    ? 'Product details'
    : pageNames[location.pathname] ?? 'ReWave workspace'

  const closeMenu = () => setMobileOpen(false)

  return (
    <div className="workspace">
      <button className={`sidebar-scrim${mobileOpen ? ' visible' : ''}`} onClick={closeMenu} aria-label="Close navigation" />
      <aside className={`sidebar${mobileOpen ? ' sidebar-open' : ''}`}>
        <div className="sidebar-brand">
          <Brand />
          <button className="icon-button mobile-close" onClick={closeMenu} aria-label="Close menu"><X size={20} /></button>
        </div>
        <div className="workspace-switcher">
          <span className="workspace-avatar">RW</span>
          <span className="workspace-name"><strong>ReWave Studio</strong><small>Community workspace</small></span>
          <ChevronDown size={16} />
        </div>
        <nav className="side-nav" aria-label="Main navigation">
          {groups.map((group) => (
            <div className="nav-group" key={group.label}>
              <p>{group.label}</p>
              {group.links.map(({ to, label, icon: Icon, cart }) => (
                <NavLink key={to} to={to} onClick={closeMenu} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                  <Icon size={18} strokeWidth={1.8} />
                  <span>{label}</span>
                  {cart && itemCount > 0 && <span className="nav-count">{itemCount}</span>}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><CircleHelp size={18} /><div><strong>Need a hand?</strong><small>Help and accessibility</small></div><ChevronDown size={15} /></div>
          <div className="user-profile"><div className="profile-avatar">AM</div><div><strong>Artisan member</strong><small>Community account</small></div><ChevronDown size={16} /></div>
        </div>
      </aside>

      <div className="workspace-main">
        <header className="workspace-topbar">
          <div className="topbar-title">
            <button className="icon-button menu-toggle" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={21} /></button>
            <span>Workspace</span><span className="crumb-divider">/</span><strong>{pageTitle}</strong>
          </div>
          <div className="topbar-actions">
            <label className="global-search">
              <Search size={16} />
              <input aria-label="Search demo products" placeholder="Search demo products…" onKeyDown={(event) => {
                if (event.key === 'Enter' && event.currentTarget.value.trim()) {
                  navigate(`/marketplace?search=${encodeURIComponent(event.currentTarget.value.trim())}`)
                }
              }} />
              <kbd>/</kbd>
            </label>
            <NavLink className="topbar-help" to="/assistant"><CircleHelp size={17} /><span>Help</span></NavLink>
            <div className="profile-avatar top-avatar">AM</div>
          </div>
        </header>
        <main className="workspace-content"><Outlet /></main>
        <footer className="workspace-footer">
          <span>ReWave Nexus AI <i>·</i> Made for circular communities</span>
          <span>Prototype workspace <i>·</i> Privacy & accessibility</span>
        </footer>
      </div>
    </div>
  )
}
