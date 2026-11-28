import { lazy, Suspense, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
  ArrowRight, ArrowUpRight, BadgeCheck, BarChart3, Camera,
  Check, ChevronDown, CircleAlert, Clock3, Download, FileImage, Filter,
  Heart, Leaf, Minus, Package, Plus, QrCode, ScanLine, Search, ShoppingBag,
  Sparkles, Sprout, Upload, Users, Wallet, Wind, X,
} from 'lucide-react'
import { apiService, getApiErrorMessage } from '../services/api.js'
import { useCart } from '../state/useCart.js'
import { AsyncButton, DemoBadge, EmptyState, FormError, MetricCard, PageHeader, SectionHeading } from '../components/UI.jsx'

const ActivityChart = lazy(() => import('../components/Charts.jsx').then((module) => ({ default: module.ActivityChart })))
const ImpactBarChart = lazy(() => import('../components/Charts.jsx').then((module) => ({ default: module.ImpactBarChart })))
const MaterialPieChart = lazy(() => import('../components/Charts.jsx').then((module) => ({ default: module.MaterialPieChart })))

const demoProducts = [
  { id: 'woven-tote', name: 'Everyday patchwork tote', maker: 'Demo maker profile 01', price: 680, category: 'Accessories', material: 'Upcycled cotton', palette: 'sage', note: 'Made from reclaimed cotton offcuts.' },
  { id: 'indigo-pouch', name: 'Indigo story pouch', maker: 'Demo maker profile 02', price: 420, category: 'Accessories', material: 'Reclaimed denim', palette: 'indigo', note: 'Small-batch sewn from repurposed denim.' },
  { id: 'woven-runner', name: 'Soft woven table runner', maker: 'Demo maker profile 03', price: 950, category: 'Home', material: 'Mixed textile remnants', palette: 'rust', note: 'A hand-finished accent for everyday tables.' },
]

const materialLegend = [
  { name: 'Cotton', color: '#4e775e' },
  { name: 'Denim', color: '#829a75' },
  { name: 'Mixed', color: '#d3a875' },
  { name: 'Other', color: '#dce4d5' },
]

function ProductTile({ product }) {
  return <div className={`product-tile product-${product.palette}`} role="img" aria-label={`Illustrative image for demo product ${product.name}`}><span className="tile-sun" /><span className="tile-fabric" /><span className="tile-fabric tile-fabric-small" /><span className="tile-label">REWOVEN<br />WITH CARE</span></div>
}

function ProductCard({ product, onAdd }) {
  const [saved, setSaved] = useState(false)
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image-link" aria-label={`View ${product.name}`}><ProductTile product={product} /><span className="product-category">{product.category}</span></Link>
      <div className="product-card-body">
        <div className="product-title-line"><Link to={`/products/${product.id}`}><h3>{product.name}</h3></Link><button type="button" className={`icon-button favorite-button${saved ? ' is-saved' : ''}`} aria-label={saved ? `Remove ${product.name} from saved pieces` : `Save ${product.name}`} aria-pressed={saved} onClick={() => setSaved((current) => !current)}><Heart size={17} fill={saved ? 'currentColor' : 'none'} /></button></div>
        <p>{product.maker}</p>
        <div className="product-buy-line"><strong>₹{product.price.toLocaleString('en-IN')}</strong><button className="button button-outline button-small" onClick={() => onAdd(product)}><Plus size={14} /> Add</button></div>
      </div>
    </article>
  )
}

function DataNotice({ children = 'Illustrative interface only. Data shown is not a measured platform result.' }) {
  return <div className="data-notice"><CircleAlert size={15} />{children}</div>
}

function IntegrationPanel({ icon: Icon = ScanLine, title, description, accept = 'image/*', submitLabel = 'Send for analysis', onSubmit }) {
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    if (!file) {
      setError('Choose a file before continuing.')
      return
    }
    if (!file.type.startsWith('image/')) {
      setError('Choose an image file to continue.')
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('Choose an image smaller than 10 MB.')
      return
    }
    setLoading(true)
    try {
      const response = await onSubmit(file)
      setSuccess(response.data?.message ?? 'The request completed.')
    } catch (requestError) {
      setError(getApiErrorMessage(requestError))
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="integration-panel" onSubmit={submit}>
      <div className="integration-icon"><Icon size={22} /></div>
      <h2>{title}</h2><p>{description}</p>
      <label className={`upload-zone${file ? ' has-file' : ''}`}>
        <input type="file" accept={accept} onChange={(event) => { setFile(event.target.files?.[0] ?? null); setError(''); setSuccess('') }} />
        <span className="upload-symbol">{file ? <FileImage size={22} /> : <Upload size={22} />}</span>
        <strong>{file ? file.name : 'Choose a file to get started'}</strong>
        <small>{file ? 'Select another file to replace it' : 'Tap to browse · JPG, PNG or WebP'}</small>
      </label>
      {file && <div className="file-selected"><Check size={15} /> File selected <span>{(file.size / (1024 * 1024)).toFixed(2)} MB</span><button type="button" className="icon-button" onClick={() => setFile(null)} aria-label="Remove file"><X size={15} /></button></div>}
      <FormError>{error}</FormError>
      {success && <p className="success-message" role="status"><Check size={16} />{success}</p>}
      <AsyncButton type="submit" loading={loading}>{submitLabel}</AsyncButton>
      <small className="integration-footnote">Analysis requires a configured backend. No result is shown until a real service responds.</small>
    </form>
  )
}

export function WorkspaceDashboard() {
  const navigate = useNavigate()
  return (
    <>
      <PageHeader eyebrow="SATURDAY, 28 NOVEMBER" title="Good morning, maker." description="A little progress adds up. What would you like to work on today?" action={<DemoBadge />} />
      <DataNotice>All figures and activity on this dashboard are illustrative demo data—not real measurements.</DataNotice>
      <div className="metric-grid">
        <MetricCard label="Textile diverted" value="— kg" note="Connect verified material records" icon={Leaf} tone="green" />
        <MetricCard label="Ideas explored" value="—" note="No recommendations generated yet" icon={Sparkles} tone="sage" />
        <MetricCard label="Pieces in progress" value="—" note="Your studio activity will appear here" icon={Package} tone="cream" />
        <MetricCard label="Community makers" value="—" note="Community totals are not connected" icon={Users} tone="lavender" />
      </div>
      <div className="dashboard-grid">
        <section className="panel activity-panel">
          <SectionHeading title="Your week at a glance" description="Sample visualization · not account activity" action={<button type="button" className="select-button">This week <ChevronDown size={15} /></button>} />
          <div className="chart-legend"><span><i className="legend-dot green-dot" /> Pieces made</span><span><i className="legend-dot gold-dot" /> Materials prepared</span></div>
          <div className="chart-wrap chart-large"><Suspense fallback={<div className="chart-loading">Loading chart…</div>}><ActivityChart /></Suspense></div>
          <div className="chart-disclaimer">Illustrative values only · No live account data connected</div>
        </section>
        <section className="panel quick-panel">
          <SectionHeading title="A good place to begin" description="Pick up a useful next step." />
          <div className="quick-actions">
            {[
              { icon: Camera, title: 'Explore a fabric', text: 'Start with a material photo', to: '/fabric-analysis' },
              { icon: Sparkles, title: 'Find an upcycle idea', text: 'Think through a project', to: '/recommendations' },
              { icon: MessageCircleFallback, title: 'Get stitching guidance', text: 'Browse the assistant', to: '/assistant' },
            ].map(({ icon: Icon, title, text, to }) => <Link className="quick-action" to={to} key={title}><span className="quick-action-icon"><Icon size={18} /></span><span><strong>{title}</strong><small>{text}</small></span><ArrowUpRight size={16} /></Link>)}
          </div>
        </section>
      </div>
      <section className="panel dashboard-bottom">
        <div><div className="section-title-with-icon"><span className="section-icon"><Leaf size={17} /></span><h2>Small steps, real change</h2></div><p>Keep material notes, explore possibilities, and give makers the credit they deserve.</p></div>
        <button className="button button-primary" onClick={() => navigate('/fabric-analysis')}>Explore a material <ArrowRight size={16} /></button>
      </section>
    </>
  )
}

function MessageCircleFallback(props) {
  return <Sparkles {...props} />
}

export function FabricAnalysisPage() {
  return (
    <>
      <PageHeader eyebrow="MATERIAL DISCOVERY" title="Get to know your fabric." description="Share a clear image to start a material analysis when the service is available." />
      <div className="feature-layout">
        <IntegrationPanel icon={ScanLine} title="Fabric analysis" description="Add one well-lit image of the textile. A configured analysis service can then return a response; this prototype does not predict fabric type." onSubmit={apiService.analyzeFabric} submitLabel="Analyze fabric" />
        <aside className="guide-card">
          <span className="guide-illustration"><Camera size={30} /></span>
          <p className="eyebrow">A HELPFUL PHOTO</p><h2>Good light helps us see the details.</h2>
          <ul className="check-list"><li><Check size={15} />Lay the fabric flat</li><li><Check size={15} />Use natural, even light</li><li><Check size={15} />Keep other objects out of frame</li></ul>
          <DataNotice>No textile classifier or trained weights are connected.</DataNotice>
        </aside>
      </div>
      <section className="panel information-panel"><div className="section-title-with-icon"><span className="section-icon"><Wind size={17} /></span><h2>Why analyze materials?</h2></div><p>Understanding fiber, texture, and condition can help makers choose suitable reuse methods. Always verify automated suggestions with your own experience and safe handling practices.</p></section>
    </>
  )
}

export function FabricVerificationPage() {
  const [material, setMaterial] = useState('')
  const [source, setSource] = useState('')
  const [condition, setCondition] = useState('good')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    if (material.trim().length < 2) {
      setError('Enter a material name or description.')
      return
    }
    setLoading(true)
    try {
      const result = await apiService.verifyFabric({ material, source, condition })
      setSuccess(result.data?.message ?? 'Verification request completed.')
    } catch (requestError) {
      setError(getApiErrorMessage(requestError))
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <PageHeader eyebrow="MATERIAL RECORDS" title="Verify what you have." description="Record what you know about the textile before using it in a new piece." />
      <div className="feature-layout">
        <form className="panel workflow-form" onSubmit={submit}>
          <div className="section-title-with-icon"><span className="section-icon"><BadgeCheck size={18} /></span><h2>Material notes</h2></div>
          <p className="form-intro">Your own observations are valuable. This form does not certify fiber content or safety.</p>
          <label className="form-field">What material do you think it is?
            <input value={material} onChange={(event) => setMaterial(event.target.value)} placeholder="e.g. cotton blend, denim, unknown" required minLength={2} />
          </label>
          <label className="form-field">Where did it come from?
            <input value={source} onChange={(event) => setSource(event.target.value)} placeholder="Optional source or collection note" />
          </label>
          <label className="form-field">Condition
            <select value={condition} onChange={(event) => setCondition(event.target.value)}>
              <option value="good">Ready to use</option><option value="needs-cleaning">Needs cleaning</option><option value="needs-repair">Needs repair</option><option value="unknown">Not sure</option>
            </select>
          </label>
          <DataNotice>Verification is a future service. Your notes stay in this form only.</DataNotice>
          {error && <FormError>{error}</FormError>}
          {success && <p className="success-message" role="status"><Check size={16} />{success}</p>}
          <AsyncButton type="submit" loading={loading}>Request verification</AsyncButton>
        </form>
        <aside className="guide-card"><span className="guide-illustration"><BadgeCheck size={29} /></span><p className="eyebrow">VERIFY WITH CARE</p><h2>Labels and touch can tell different stories.</h2><p>Record the source and your observations separately. When in doubt, keep the material marked as unknown until you can check it safely.</p><Link className="underlined-link" to="/label-ocr">Read a care label <ArrowRight size={15} /></Link></aside>
      </div>
    </>
  )
}

export function LabelOcrPage() {
  return (
    <>
      <PageHeader eyebrow="TEXTILE LABEL READER" title="Make care instructions clearer." description="Upload a readable photo of a textile label to request text extraction." />
      <div className="feature-layout">
        <IntegrationPanel icon={FileImage} title="Read a care label" description="Use a close, sharp image with the entire label in frame. Text extraction needs a configured OCR service and may require human review." accept="image/*" onSubmit={apiService.readTextileLabel} submitLabel="Read label" />
        <aside className="guide-card">
          <span className="guide-illustration"><FileImage size={29} /></span><p className="eyebrow">FOR A CLEARER READ</p><h2>Keep the label flat and in focus.</h2>
          <ul className="check-list"><li><Check size={15} />Avoid shadows and glare</li><li><Check size={15} />Include the full set of symbols</li><li><Check size={15} />Check extracted text before acting</li></ul>
          <DataNotice>OCR is not connected; no text is being extracted.</DataNotice>
        </aside>
      </div>
    </>
  )
}

export function RecommendationsPage() {
  const [material, setMaterial] = useState('')
  const [amount, setAmount] = useState('')
  const [skills, setSkills] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')
    if (!material.trim()) {
      setError('Tell us what material you would like to use.')
      return
    }
    setLoading(true)
    try {
      const response = await apiService.getRecommendations({ material, amount, skills })
      setMessage(response.data?.message ?? 'Your request was sent.')
    } catch (requestError) {
      setError(getApiErrorMessage(requestError))
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <PageHeader eyebrow="MAKE SOMETHING MEANINGFUL" title="What could this become?" description="Share a few details about your material and making comfort. Recommendations will only appear once a real service is connected." />
      <div className="feature-layout">
        <form className="panel workflow-form" onSubmit={submit}>
          <div className="section-title-with-icon"><span className="section-icon"><Sparkles size={18} /></span><h2>Your materials & skills</h2></div>
          <label className="form-field">What textile do you have?
            <textarea rows="3" value={material} onChange={(event) => setMaterial(event.target.value)} placeholder="Tell us what you know—fabric type, colour, feel..." required />
          </label>
          <label className="form-field">How much material? <span className="field-optional">Optional</span>
            <input value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="e.g. a few scraps, 1 metre" />
          </label>
          <label className="form-field">What making skills would you like to use? <span className="field-optional">Optional</span>
            <input value={skills} onChange={(event) => setSkills(event.target.value)} placeholder="e.g. hand stitching, weaving, new to sewing" />
          </label>
          <DataNotice>No generated recommendations are shown without a connected, validated service.</DataNotice>
          {error && <FormError>{error}</FormError>}
          {message && <p className="success-message" role="status"><Check size={16} />{message}</p>}
          <AsyncButton type="submit" loading={loading}>Ask for ideas</AsyncButton>
        </form>
        <aside className="guide-card idea-card"><span className="guide-illustration"><Sprout size={29} /></span><p className="eyebrow">A MAKER’S REMINDER</p><h2>Start with what feels possible.</h2><p>Reuse ideas work best when they match your tools, time, material condition, and the skills you want to practice.</p><Link className="underlined-link" to="/assistant">Explore stitching guide <ArrowRight size={15} /></Link></aside>
      </div>
    </>
  )
}

export function AssistantPage() {
  const [question, setQuestion] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setStatus('')
    if (question.trim().length < 4) {
      setError('Write a little more so we understand your question.')
      return
    }
    setLoading(true)
    try {
      const response = await apiService.askAssistant({ message: question })
      setStatus(response.data?.message ?? 'Your question was sent.')
      setQuestion('')
    } catch (requestError) {
      setError(getApiErrorMessage(requestError))
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <PageHeader eyebrow="A FRIENDLY MAKING COMPANION" title="Let’s work it out together." description="Ask about planning a project, sewing steps, or how to make use of what you already have." />
      <div className="assistant-layout">
        <section className="panel assistant-panel">
          <div className="assistant-welcome"><span className="assistant-spark"><Sparkles size={21} /></span><div><h2>Your stitching guide</h2><p>Ask a question to get started. The AI assistant is not connected in this prototype.</p></div></div>
          <div className="assistant-suggestions"><span>Try asking about</span><div className="suggestion-chips"><button type="button" onClick={() => setQuestion('How can I plan a simple patchwork project?')}>Planning a patchwork project</button><button type="button" onClick={() => setQuestion('What should I check before reusing a textile?')}>Preparing a textile</button><button type="button" onClick={() => setQuestion('How can I make a simple fabric pouch?')}>Making a simple pouch</button></div></div>
          {status && <div className="success-message" role="status"><Check size={16} />{status}</div>}
          <form className="assistant-input" onSubmit={submit}>
            <label htmlFor="assistant-question">Your question</label>
            <textarea id="assistant-question" rows="3" value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Tell us what you’re making or where you’re stuck..." />
            {error && <FormError>{error}</FormError>}
            <div className="assistant-input-bottom"><small>Never share sensitive personal details.</small><AsyncButton type="submit" loading={loading}>Send question</AsyncButton></div>
          </form>
        </section>
        <aside className="guide-card"><span className="guide-illustration"><Heart size={29} /></span><p className="eyebrow">MADE FOR PEOPLE</p><h2>Your own experience matters most.</h2><p>Use any future AI guidance as a starting point. You know your materials, tools, and local ways of making best.</p><DataNotice>AI responses will not be simulated here.</DataNotice></aside>
      </div>
    </>
  )
}

export function MarketplacePage() {
  const { addItem } = useCart()
  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get('search') ?? ''
  const [category, setCategory] = useState('All pieces')
  const [notice, setNotice] = useState('')
  const filtered = demoProducts.filter((product) => (category === 'All pieces' || product.category === category) && `${product.name} ${product.maker} ${product.material}`.toLowerCase().includes(search.toLowerCase()))

  const updateSearch = (value) => {
    if (value) setSearchParams({ search: value }, { replace: true })
    else setSearchParams({}, { replace: true })
  }

  const add = (product) => {
    addItem(product)
    setNotice(`${product.name} added to your basket (demo).`)
  }

  return (
    <>
      <PageHeader eyebrow="MADE WITH MEANING" title="A marketplace for second lives." description="Discover thoughtfully made pieces and meet the hands behind them." action={<DemoBadge />} />
      <DataNotice>These sample products and maker names are fictional demo entries. They are not real listings or available for purchase.</DataNotice>
      <section className="marketplace-banner">
        <div><p className="eyebrow">MAKER SPOTLIGHT · DEMO PROFILE</p><h2>Made slowly.<br />Loved for longer.</h2><p>Browse illustrative examples of how recovered textiles can become everyday companions.</p><span className="spotlight-maker">A concept from the ReWave community</span></div>
        <div className="banner-art"><div className="banner-fabric" /><div className="banner-thread" /><span>REWOVEN<br />STORIES</span></div>
      </section>
      <div className="market-toolbar"><div className="market-tabs">{['All pieces', 'Accessories', 'Home'].map((tab) => <button type="button" key={tab} onClick={() => setCategory(tab)} className={category === tab ? 'selected' : ''}>{tab}</button>)}</div><label className="market-search"><Search size={16} /><input value={search} onChange={(event) => updateSearch(event.target.value)} placeholder="Find a piece" aria-label="Search demo products" /><Filter size={15} /></label></div>
      {notice && <p className="success-message" role="status"><Check size={16} />{notice}<button className="clear-notice" onClick={() => setNotice('')} aria-label="Dismiss message"><X size={14} /></button></p>}
      <div className="product-grid">{filtered.map((product) => <ProductCard key={product.id} product={product} onAdd={add} />)}</div>
      {!filtered.length && <EmptyState icon={Search} title="No pieces found" description="Try another search or choose a different category." />}
    </>
  )
}

export function ProductDetailPage() {
  const { productId } = useParams()
  const { addItem } = useCart()
  const product = demoProducts.find((item) => item.id === productId)
  const [added, setAdded] = useState(false)
  if (!product) return <EmptyState icon={Package} title="This piece isn’t here" description="It may have moved or the link may be incorrect." action={<Link className="button button-primary" to="/marketplace">Visit marketplace <ArrowRight size={16} /></Link>} />

  return (
    <>
      <div className="breadcrumb"><Link to="/marketplace">Marketplace</Link><span>/</span><span>{product.name}</span><DemoBadge /></div>
      <DataNotice>Fictional demo listing. No artisan, inventory, payment, or fulfillment service is connected.</DataNotice>
      <div className="product-detail-layout">
        <ProductTile product={product} />
        <section className="product-detail-copy">
          <span className="product-detail-tag">{product.category} · {product.material}</span>
          <h1>{product.name}</h1>
          <p className="maker-line">Made by <strong>{product.maker}</strong></p>
          <p className="product-price">₹{product.price.toLocaleString('en-IN')} <small>Demo price only</small></p>
          <p>{product.note} Every piece tells a story of careful making and materials given a second life.</p>
          <div className="detail-divider" />
          <div className="detail-benefit"><Leaf size={18} /><span><strong>Thoughtfully reimagined</strong><small>Material history shown as illustrative content.</small></span></div>
          <div className="detail-benefit"><Users size={18} /><span><strong>Maker-led work</strong><small>Artisan profiles will be verified when the marketplace is real.</small></span></div>
          <button className="button button-dark button-large" onClick={() => { addItem(product); setAdded(true) }}>{added ? <Check size={17} /> : <ShoppingBag size={17} />}{added ? 'Added to basket' : 'Add to basket'}<ArrowRight size={16} /></button>
          {added && <p className="success-message" role="status">Added to your local demo basket.</p>}
        </section>
      </div>
    </>
  )
}

export function CartPage() {
  const { items, total, updateQuantity } = useCart()
  const [message, setMessage] = useState('')
  return (
    <>
      <PageHeader eyebrow="YOUR BASKET" title="A few thoughtful finds." description="Products in this prototype basket are stored only in your current browser session." />
      <DataNotice>Demo basket only. Checkout and payment are not available.</DataNotice>
      {items.length ? <div className="cart-layout"><section className="panel cart-items">
        {items.map((item) => <article className="cart-row" key={item.id}><ProductTile product={item} /><div className="cart-item-copy"><Link to={`/products/${item.id}`}><h2>{item.name}</h2></Link><p>{item.maker}</p><small>₹{item.price.toLocaleString('en-IN')} each · Demo item</small><div className="quantity-control"><button aria-label={`Decrease ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus size={14} /></button><span>{item.quantity}</span><button aria-label={`Increase ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={14} /></button></div></div><strong className="cart-line-price">₹{(item.price * item.quantity).toLocaleString('en-IN')}</strong><button className="icon-button remove-item" onClick={() => updateQuantity(item.id, 0)} aria-label={`Remove ${item.name}`}><X size={17} /></button></article>)}
      </section><aside className="panel cart-summary"><h2>Basket summary</h2><div className="summary-line"><span>Subtotal (demo)</span><strong>₹{total.toLocaleString('en-IN')}</strong></div><div className="summary-line"><span>Delivery</span><span>Not calculated</span></div><div className="summary-total"><span>Total</span><strong>₹{total.toLocaleString('en-IN')}</strong></div><button className="button button-dark button-full" onClick={() => setMessage('Checkout is not connected. No order has been placed.')}>Continue to checkout <ArrowRight size={16} /></button>{message && <p className="auth-notice" role="status">{message}</p>}<p className="summary-note">No payment details are collected in this prototype.</p></aside></div> : <EmptyState icon={ShoppingBag} title="Your basket is ready for a story." description="Browse demo pieces and add one here. Nothing will be purchased." action={<Link className="button button-primary" to="/marketplace">Explore the marketplace <ArrowRight size={16} /></Link>} />}
    </>
  )
}

export function OrdersPage() {
  return (
    <>
      <PageHeader eyebrow="YOUR ACTIVITY" title="Orders & requests." description="A clear place for order history, materials, and things in progress." action={<DemoBadge />} />
      <DataNotice>Sample order rows below are illustrative and do not represent real transactions.</DataNotice>
      <div className="order-filter-row"><div className="market-tabs"><button className="selected">All activity</button><button>Orders</button><button>Material requests</button></div><button className="select-button"><Filter size={15} /> Filter</button></div>
      <section className="panel table-panel"><table className="data-table"><thead><tr><th>Reference</th><th>Details</th><th>Date</th><th>Status</th><th>Amount</th><th aria-label="Open detail" /></tr></thead><tbody>
        <tr><td className="order-ref">RW-DEMO-014</td><td><strong>Patchwork tote</strong><small>Demo marketplace example</small></td><td>12 Nov 2026</td><td><span className="status-tag status-complete"><Check size={12} /> Sample complete</span></td><td>₹680</td><td><button className="icon-button" aria-label="View sample order"><ArrowUpRight size={16} /></button></td></tr>
        <tr><td className="order-ref">RW-DEMO-013</td><td><strong>Material collection</strong><small>Illustrative activity item</small></td><td>04 Nov 2026</td><td><span className="status-tag status-pending"><Clock3 size={12} /> Sample pending</span></td><td>—</td><td><button className="icon-button" aria-label="View sample request"><ArrowUpRight size={16} /></button></td></tr>
      </tbody></table></section>
      <p className="table-mobile-note">On small screens, swipe horizontally to view all details.</p>
    </>
  )
}

export function ArtisanPage() {
  const [tab, setTab] = useState('Overview')
  return (
    <>
      <PageHeader eyebrow="YOUR MAKING SPACE" title="Welcome to your studio." description="A calm home for your creations, orders, and earnings." action={<DemoBadge />} />
      <DataNotice>This artisan studio preview uses illustrative metrics and sample work—not real maker data.</DataNotice>
      <div className="artisan-profile panel"><div className="artisan-avatar">AM</div><div className="artisan-profile-copy"><span className="profile-kicker">COMMUNITY MAKER · DEMO PROFILE</span><h2>Artisan member</h2><p>Maker profile and location details will be added by each artisan.</p><span className="profile-location"><Leaf size={14} /> ReWave community</span></div><button className="button button-outline">Edit profile <ArrowUpRight size={15} /></button></div>
      <div className="metric-grid artisan-metrics"><MetricCard label="Pieces listed" value="—" note="No listings connected" icon={Package} tone="green" /><MetricCard label="Open orders" value="—" note="No order data available" icon={ShoppingBag} tone="sage" /><MetricCard label="Earnings" value="—" note="No payment data available" icon={Wallet} tone="cream" /><MetricCard label="Maker story views" value="—" note="No analytics connected" icon={Users} tone="lavender" /></div>
      <div className="section-tabbar">{['Overview', 'My pieces', 'Orders', 'Earnings'].map((item) => <button key={item} className={tab === item ? 'selected' : ''} onClick={() => setTab(item)}>{item}</button>)}</div>
      <section className="panel artisan-work"><div><SectionHeading title={tab === 'My pieces' ? 'Your pieces' : tab === 'Orders' ? 'Your orders' : tab === 'Earnings' ? 'Your earnings' : 'Your creative corner'} description="A simple view of your maker workspace." /></div><EmptyState icon={tab === 'Orders' ? ShoppingBag : tab === 'Earnings' ? Wallet : Package} title={tab === 'Overview' ? 'Your story starts here.' : `No ${tab.toLowerCase()} to show yet.`} description="When connected, your real work and activity will appear in this space." action={<Link className="button button-primary" to="/marketplace">Explore sample pieces <ArrowRight size={15} /></Link>} /></section>
    </>
  )
}

export function TraceabilityPage() {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [lookedUp, setLookedUp] = useState(false)
  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setLookedUp(false)
    if (code.trim().length < 4) {
      setError('Enter a product code with at least 4 characters.')
      return
    }
    setLoading(true)
    try {
      await apiService.lookupProductStory(code.trim())
      setLookedUp(true)
    } catch (requestError) {
      setLoading(false)
      setError(getApiErrorMessage(requestError))
      return
    }
    setLoading(false)
  }
  return (
    <>
      <PageHeader eyebrow="FROM MATERIAL TO MAKER" title="Every piece has a story." description="Use a product code to view the journey behind a ReWave creation." />
      <div className="trace-layout">
        <section className="panel trace-search-panel"><div className="trace-icon"><QrCode size={26} /></div><h2>Find a product story</h2><p>Enter the code printed near the QR mark on a ReWave product tag.</p><form onSubmit={submit}><label className="form-field" htmlFor="trace-code">Product code</label><div className="trace-input"><input id="trace-code" value={code} onChange={(event) => { setCode(event.target.value); setError(''); setLookedUp(false) }} placeholder="e.g. RW-0000" /><button type="submit" disabled={loading}>{loading ? 'Checking…' : 'Look up'} <ArrowRight size={15} /></button></div>{error && <FormError>{error}</FormError>}</form><div className="trace-privacy"><ShieldIcon /><span>Only publicly shared product details should be linked to a QR code.</span></div></section>
        <div className="trace-preview">        <div className="trace-preview-top"><span>THE JOURNEY</span><span>01 — 04</span></div><div className="trace-qr"><QrCode size={98} strokeWidth={1} /><span>SCAN TO<br />DISCOVER</span></div><h3>{lookedUp ? 'Product story request complete' : 'A story waiting to be told'}</h3><p>Material origin · maker story · making process · next life</p><DataNotice>Example layout only. No QR product records are connected.</DataNotice></div>
      </div>
    </>
  )
}

function ShieldIcon() {
  return <BadgeCheck size={17} />
}

export function SustainabilityPage() {
  return (
    <>
      <PageHeader eyebrow="OUR SHARED IMPACT" title="See the bigger picture." description="Understand material journeys and community progress with transparent, verified reporting." action={<DemoBadge />} />
      <DataNotice>Charts use illustrative sample values for layout only. No environmental impact is calculated or claimed.</DataNotice>
      <div className="metric-grid impact-metrics"><MetricCard label="Material reused" value="— kg" note="Awaiting verified material records" icon={Leaf} tone="green" /><MetricCard label="Pieces made" value="—" note="Awaiting completed item data" icon={Package} tone="sage" /><MetricCard label="Makers engaged" value="—" note="Awaiting opted-in community data" icon={Users} tone="cream" /></div>
      <div className="impact-chart-grid">
        <section className="panel"><SectionHeading title="Materials reimagined" description="Sample monthly trend · not platform results" /><div className="chart-wrap chart-large"><Suspense fallback={<div className="chart-loading">Loading chart…</div>}><ImpactBarChart /></Suspense></div><div className="chart-disclaimer">Illustrative sample data · Not an impact measurement</div></section>
        <section className="panel materials-panel"><SectionHeading title="Material mix" description="Illustrative distribution only" /><div className="donut-wrap"><Suspense fallback={<div className="chart-loading">Loading chart…</div>}><MaterialPieChart /></Suspense><div className="donut-center"><strong>—</strong><span>verified</span></div></div><div className="material-legend">{materialLegend.map((item) => <span key={item.name}><i style={{ backgroundColor: item.color }} />{item.name}<b>Demo</b></span>)}</div></section>
      </div>
      <section className="impact-principles"><div><Sprout size={20} /><strong>Measure with care</strong><span>Separate measured values from estimates.</span></div><div><Users size={20} /><strong>People in the picture</strong><span>Report only with consent and context.</span></div><div><Wind size={20} /><strong>No greenwashing</strong><span>Claims need evidence and clear methods.</span></div></section>
    </>
  )
}

export function AdminPage() {
  const [tab, setTab] = useState('Overview')
  return (
    <>
      <PageHeader eyebrow="COMMUNITY OPERATIONS" title="Admin workspace." description="A thoughtful overview of tools for running a fair and trustworthy platform." action={<DemoBadge />} />
      <DataNotice>Admin metrics are blank by design. No users, transactions, moderation queues, or system logs are exposed.</DataNotice>
      <div className="metric-grid admin-metrics"><MetricCard label="Registered members" value="—" note="No account system connected" icon={Users} tone="green" /><MetricCard label="Marketplace listings" value="—" note="No listing service connected" icon={StoreIcon} tone="sage" /><MetricCard label="Items needing review" value="—" note="No moderation queue available" icon={CircleAlert} tone="cream" /><MetricCard label="Platform status" value="Prototype" note="AI and commerce integrations not connected" icon={ActivityIcon} tone="lavender" /></div>
      <div className="section-tabbar">{['Overview', 'Members', 'Listings', 'Reports'].map((item) => <button key={item} onClick={() => setTab(item)} className={tab === item ? 'selected' : ''}>{item}</button>)}</div>
      <section className="panel admin-table-panel"><SectionHeading title={`${tab} overview`} description="Connected operational data will appear here." action={<button className="select-button"><Download size={15} /> Export</button>} /><EmptyState icon={BarChart3} title="No live data connected" description="This area will display verified platform operations once an admin service is configured." /></section>
    </>
  )
}

function StoreIcon(props) {
  return <ShoppingBag {...props} />
}

function ActivityIcon(props) {
  return <BarChart3 {...props} />
}

export function NotFoundPage() {
  return <div className="not-found"><span className="not-found-number">404</span><h1>This path needs a little reweaving.</h1><p>We couldn’t find the page you were looking for.</p><Link className="button button-dark" to="/">Back to home <ArrowRight size={16} /></Link></div>
}
