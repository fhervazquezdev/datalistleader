import { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowRight, Building2, Check, ChevronDown, ChevronRight, CircleDollarSign,
  ClipboardList, Globe2, HeartPulse, Home, Mail, MapPin, Menu, Phone,
  ShieldCheck, Sparkles, UsersRound, X,
} from 'lucide-react'
import { pages } from './data/pages'
import './styles.css'

const groups = [
  {
    label: 'Real Estate', path: '/real-estate-leads/', icon: Home, accent: 'cyan',
    items: ['pre-foreclosure-leads', 'short-sale-leads', 'non-owner-occupied-leads', 'va-fha-mortgage-leads', 'reverse-mortgage-leads'],
  },
  {
    label: 'Business', path: '/business-leads/', icon: Building2, accent: 'amber',
    items: ['small-business-leads', 'large-business-leads', 'businesses-without-website-leads'],
  },
  {
    label: 'Consumer', path: '/consumer-leads/', icon: UsersRound, accent: 'violet',
    items: ['automotive-year-make-model-leads', 'renter-leads', 'homeowner-leads', 'medical-ailment-leads', 'diabetic-leads'],
  },
  {
    label: 'Debt', path: '/debt-leads/', icon: CircleDollarSign, accent: 'lime',
    items: ['credit-card-debt-leads', 'tax-lien-leads', 'late-mortgage-leads', 'late-auto-loan-leads', 'student-loan-debt-leads', 'bankruptcy-leads'],
  },
]

const pageBySlug = Object.fromEntries(pages.map((page) => [page.slug, page]))
const pageByPath = Object.fromEntries(pages.map((page) => [page.path, page]))
const categoryByPath = Object.fromEntries(groups.map((group) => [group.path, group]))

function go(path) {
  window.history.pushState({}, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function Link({ to, children, className = '', onClick }) {
  return <a href={to} className={className} onClick={(event) => {
    if (to.startsWith('/')) { event.preventDefault(); go(to) }
    onClick?.(event)
  }}>{children}</a>
}

function Logo({ light = false }) {
  return <Link to="/" className={`brand ${light ? 'brand--light' : ''}`} aria-label="Data List Leader home">
    <img className="brand-image" src="/media/Data-List-Leader-Logo-e1457243930882.png" alt="Data List Leader" />
  </Link>
}

function Header({ route }) {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState(null)
  return <>
    <div className="topbar"><div className="shell topbar-inner"><span>Custom audiences. Clearer results.</span><div><a href="tel:+18775003282"><Phone size={13} /> (877) 500-3282</a><a href="mailto:info@datalistleader.com"><Mail size={13} /> info@datalistleader.com</a></div></div></div>
    <header className="header"><div className="shell header-inner">
      <Logo />
      <nav className="desktop-nav" aria-label="Primary navigation">
        <Link to="/" className={route === '/' ? 'active' : ''}>Home</Link>
        <Link to="/about/" className={route === '/about/' ? 'active' : ''}>About</Link>
        {groups.map((group) => <div className="nav-menu" key={group.label}>
          <Link to={group.path} className={route.startsWith(group.path) ? 'active' : ''}>{group.label}<ChevronDown size={14} /></Link>
          <div className="dropdown"><Link to={group.path} className="dropdown-title">Explore {group.label} leads <ArrowRight size={15} /></Link>{group.items.map((slug) => <Link key={slug} to={pageBySlug[slug].path}>{pageBySlug[slug].title}</Link>)}</div>
        </div>)}
      </nav>
      <Link to="/contact/" className="button button--small desktop-cta">Get a free quote <ArrowRight size={16} /></Link>
      <button className="mobile-toggle" onClick={() => setOpen(true)} aria-label="Open navigation"><Menu /></button>
    </div></header>
    {open && <div className="mobile-panel"><div className="mobile-panel-head"><Logo /><button onClick={() => setOpen(false)} aria-label="Close navigation"><X /></button></div><nav>
      <Link to="/" onClick={() => setOpen(false)}>Home</Link><Link to="/about/" onClick={() => setOpen(false)}>About</Link>
      {groups.map((group) => <div className="mobile-group" key={group.label}><button onClick={() => setExpanded(expanded === group.label ? null : group.label)}>{group.label}<ChevronDown className={expanded === group.label ? 'rotate' : ''} size={18} /></button>{expanded === group.label && <div><Link to={group.path} onClick={() => setOpen(false)}>All {group.label} leads</Link>{group.items.map((slug) => <Link key={slug} to={pageBySlug[slug].path} onClick={() => setOpen(false)}>{pageBySlug[slug].title}</Link>)}</div>}</div>)}
      <Link to="/contact/" className="button" onClick={() => setOpen(false)}>Get a free quote <ArrowRight size={16} /></Link>
    </nav></div>}
  </>
}

function Footer() {
  return <footer className="footer"><div className="shell footer-grid"><div><Logo light /><p>Precision-built audiences for marketers, investors, and growth teams.</p><a className="footer-phone" href="tel:+18775003282">(877) 500-3282</a></div>{groups.map((group) => <div key={group.label}><h3>{group.label} lists</h3>{group.items.map((slug) => <Link key={slug} to={pageBySlug[slug].path}>{pageBySlug[slug].title}</Link>)}</div>)}<div><h3>Company</h3><Link to="/about/">About us</Link><Link to="/contact/">Contact</Link><Link to="/privacy-policy/">Privacy policy</Link><Link to="/terms-and-conditions/">Terms &amp; conditions</Link></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} Data List Leader. All rights reserved.</span><span>13468 Highway 8 Business, Lakeside, CA 92040</span></div></footer>
}

function Meta({ page, route }) {
  useEffect(() => {
    const title = page?.seoTitle || 'Data List Leader | Highly Targeted Business & Consumer Lists'
    const description = page?.description || 'Data List Leader provides highly targeted lists and leads for marketers and investors.'
    document.title = title
    const ensure = (selector, make) => document.querySelector(selector) || make()
    const descriptionTag = ensure('meta[name="description"]', () => { const tag = document.createElement('meta'); tag.name = 'description'; document.head.append(tag); return tag })
    descriptionTag.content = description
    const canonical = ensure('link[rel="canonical"]', () => { const tag = document.createElement('link'); tag.rel = 'canonical'; document.head.append(tag); return tag })
    canonical.href = `https://datalistleader.com${route}`
    const ogTitle = ensure('meta[property="og:title"]', () => { const tag = document.createElement('meta'); tag.setAttribute('property', 'og:title'); document.head.append(tag); return tag })
    ogTitle.content = title
    const ogDescription = ensure('meta[property="og:description"]', () => { const tag = document.createElement('meta'); tag.setAttribute('property', 'og:description'); document.head.append(tag); return tag })
    ogDescription.content = description
  }, [page, route])
  return null
}

function Hero({ eyebrow, title, copy, children, art = true }) {
  return <section className="hero"><div className="hero-grid"></div><div className="shell hero-inner"><div className="hero-copy"><span className="eyebrow"><Sparkles size={14} /> {eyebrow}</span><h1>{title}</h1><p>{copy}</p><div className="hero-actions">{children}</div><div className="hero-note"><Check size={16} /> Built around the audience you need to reach</div></div>{art && <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="audience-card audience-card--one"><img src="/media/Audience-Icon2.png" alt="" /><span>Audience</span></div><div className="audience-card audience-card--two"><img src="/media/List-Icon2.png" alt="" /><span>Data list</span></div><div className="audience-card audience-card--three"><img src="/media/Reach-Icon2.png" alt="" /><span>Reach</span></div><div className="art-center"><ClipboardList size={36} /><span>Targeted</span></div></div>}</div></section>
}

function HomePage() {
  return <><Hero eyebrow="Highly targeted data lists" title={<>Reach Your Audience<br /><span className="hero-title-accent">With Data Lists &amp; Leads</span></>} copy="Choose your audience, generate your list, then maximize your return on investment. Contact us to receive a free price quote."><Link to="/contact/" className="button">Build your list <ArrowRight size={18} /></Link><Link to="#solutions" className="text-link" onClick={(event) => { event.preventDefault(); document.getElementById('solutions')?.scrollIntoView({ behavior: 'smooth' }) }}>Explore audiences <ChevronRight size={17} /></Link></Hero><section className="trust-strip"><div className="shell"><span><ShieldCheck /> Fresh, verified data</span><span><Globe2 /> Nationwide coverage</span><span><MapPin /> Filter to your market</span><span><Phone /> Responsive support</span></div></section><section className="section shell" id="solutions"><div className="section-heading"><span className="eyebrow eyebrow--dark">Find your audience</span><h2>Lists designed around <em>your</em> next move.</h2><p>Explore the core audience types Data List Leader makes available to marketers and investors.</p></div><div className="solution-grid">{groups.map((group, index) => { const Icon = group.icon; const page = pageByPath[group.path]; return <Link to={group.path} key={group.label} className={`solution-card solution-card--${group.accent}`}><span className="solution-number">0{index + 1}</span><div className="solution-icon"><Icon size={25} /></div><h3>{group.label} leads</h3><p>{page.description}</p><span className="card-link">Explore {group.label.toLowerCase()} <ArrowRight size={16} /></span></Link> })}</div></section><section className="process"><div className="shell process-grid"><div><span className="eyebrow">Straightforward by design</span><h2>From your market to your message—in three clear steps.</h2><p>Tell us who you want to reach. We’ll help you shape a precisely targeted audience for the channels that matter to you.</p><Link to="/contact/" className="button button--light">Start with a free quote <ArrowRight size={18} /></Link></div><ol>{[['01', 'Tell us your target', 'Share the market, customer type, and campaign goals.'], ['02', 'Choose your filters', 'Build a more useful audience with the details that matter.'], ['03', 'Put your list to work', 'Use fresh, targeted data for your outreach.']].map(([number, heading, copy]) => <li key={number}><span>{number}</span><div><h3>{heading}</h3><p>{copy}</p></div></li>)}</ol></div></section><section className="section shell feature"><div className="feature-image"><img src="/media/bg-services-01.jpg" alt="Business team reviewing campaign data" /></div><div><span className="eyebrow eyebrow--dark">Your data partner</span><h2>More clarity for every campaign.</h2><p>Data List Leader partners with clients to understand their goals and provide highly targeted leads at accessible prices. Every campaign begins with the right audience.</p><ul className="check-list"><li><Check /> Flexible targeting options</li><li><Check /> Lists for direct mail and outreach</li><li><Check /> Helpful, human support</li></ul><Link to="/about/" className="text-link text-link--dark">Meet Data List Leader <ArrowRight size={17} /></Link></div></section><section className="cta-band"><div className="shell"><div><span className="eyebrow">Ready when you are</span><h2>Let’s build a higher-converting list.</h2></div><Link to="/contact/" className="button button--light">Request a free quote <ArrowRight size={18} /></Link></div></section></>
}

function CategoryPage({ category, page }) {
  const Icon = category.icon
  return <><section className={`page-hero page-hero--${category.accent}`}><div className="shell"><span className="eyebrow"><Icon size={15} /> Targeted {category.label.toLowerCase()} data</span><h1>{page.title}</h1><p>{page.description}</p><Link to="/contact/" className="button">Get a free quote <ArrowRight size={18} /></Link></div></section><section className="section shell"><div className="section-heading section-heading--left"><span className="eyebrow eyebrow--dark">Explore options</span><h2>Find the right {category.label.toLowerCase()} audience.</h2></div><div className="product-grid">{category.items.map((slug) => { const item = pageBySlug[slug]; return <Link to={item.path} key={slug} className="product-card"><span>Data List Leader</span><h3>{item.title}</h3><p>{item.description}</p><div>View list details <ArrowRight size={16} /></div></Link> })}</div></section><MigratedContent page={page} compact /></>
}

function QuotePanel({ page }) {
  return <aside className="quote-panel"><span className="eyebrow"><Sparkles size={14} /> Free list consultation</span><h2>Start with the audience you need.</h2><p>Tell us about your next campaign. We’ll help you identify the right filters for {page.title.toLowerCase()}.</p><div className="quote-points"><span><Check size={16} /> Custom filters</span><span><Check size={16} /> Fresh data</span><span><Check size={16} /> Fast quote</span></div><Link to="/contact/" className="button">Request a free quote <ArrowRight size={17} /></Link><a className="quote-phone" href="tel:+18775003282"><Phone size={16} /> (877) 500-3282</a></aside>
}

function parseMigratedContent(markup, page) {
  if (!markup || typeof document === 'undefined') return []
  const source = document.createElement('div')
  source.innerHTML = markup
  const sections = []
  let section = { title: page.title, paragraphs: [], items: [], images: [] }
  const push = () => {
    if (section.paragraphs.length || section.items.length || section.images.length) sections.push(section)
  }
  for (const node of source.querySelectorAll('h2, h3, h4, h5, p, li, img')) {
    const text = node.textContent.replace(/\s+/g, ' ').trim()
    if (/^H[2-5]$/.test(node.tagName) && text) {
      push()
      section = { title: text, paragraphs: [], items: [], images: [] }
      continue
    }
    if (node.tagName === 'IMG' && node.getAttribute('src')) {
      section.images.push({ src: node.getAttribute('src'), alt: node.getAttribute('alt') || section.title })
      continue
    }
    if (!text || (node.tagName === 'P' && node.closest('li'))) continue
    const isList = node.tagName === 'LI' || /filter|types of|available ailments|common demographics/i.test(section.title)
    if (isList) section.items.push(text)
    else if (node.tagName === 'P') section.paragraphs.push(text)
  }
  push()
  return sections
}

function ContentBlocks({ markup, page }) {
  const sections = useMemo(() => parseMigratedContent(markup, page), [markup, page])
  return <div className="inner-page-content">{sections.map((section, index) => {
    const isFilter = /filter|types of|available ailments|common demographics/i.test(section.title)
    return <section className={`content-block ${isFilter ? 'content-block--filters' : ''} ${section.images.length ? 'content-block--with-image' : ''}`} key={`${section.title}-${index}`}>
      {section.images.map((image, imageIndex) => <figure className="content-image" key={`${image.src}-${imageIndex}`}><img src={image.src} alt={image.alt} /></figure>)}
      <div className="content-block-copy"><span className="content-index">{String(index + 1).padStart(2, '0')}</span><h2>{section.title}</h2>{section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}{section.items.length > 0 && <ul className={isFilter ? 'filter-list' : 'content-list'}>{section.items.map((item, itemIndex) => <li key={itemIndex}><Check size={16} /> {item}</li>)}</ul>}</div>
    </section>
  })}</div>
}

function MigratedContent({ page, compact = false }) {
  const [markup, setMarkup] = useState('')
  useEffect(() => { let active = true; fetch(`/content/${page.id}.html`).then((response) => response.text()).then((text) => { if (active) setMarkup(text) }).catch(() => { if (active) setMarkup('<p>Page content is currently unavailable.</p>') }); return () => { active = false } }, [page.id])
  if (!markup) return <div className={`content-loading ${compact ? 'content-loading--compact' : ''}`}><span></span><span></span><span></span></div>
  const showQuote = !compact && page.path.includes('leads')
  const isUtility = ['privacy-policy', 'terms-and-conditions', 'sitemap', 'blog'].includes(page.slug)
  return <section className={`migrated ${compact ? 'migrated--compact' : ''}`}><div className="shell content-frame"><div className={`content-rail ${showQuote ? 'content-rail--with-aside' : ''} ${isUtility ? 'content-rail--utility' : ''}`}><article className="legacy-content"><div className="content-context"><span>{isUtility ? 'Information' : 'Audience details'}</span><p>{isUtility ? page.title : `Explore the filters, coverage, and data details available for ${page.title}.`}</p></div><ContentBlocks markup={markup} page={page} /></article>{showQuote && <QuotePanel page={page} />}</div></div></section>
}

function StandardPage({ page }) {
  return <><section className="page-hero"><div className="shell"><span className="eyebrow"><Sparkles size={15} /> Data List Leader</span><h1>{page.title}</h1><p>{page.description || 'Highly targeted lists and leads, built around your campaign goals.'}</p><Link to="/contact/" className="button">Request a free quote <ArrowRight size={18} /></Link></div></section><MigratedContent page={page} /></>
}

function App() {
  const [route, setRoute] = useState(() => window.location.pathname.endsWith('/') ? window.location.pathname : `${window.location.pathname}/`)
  useEffect(() => { const sync = () => setRoute(window.location.pathname.endsWith('/') ? window.location.pathname : `${window.location.pathname}/`); window.addEventListener('popstate', sync); return () => window.removeEventListener('popstate', sync) }, [])
  const page = pageByPath[route] || pageByPath['/']
  const category = categoryByPath[route]
  const view = useMemo(() => route === '/' ? <HomePage /> : category ? <CategoryPage category={category} page={page} /> : <StandardPage page={page} />, [route, page, category])
  return <><Meta page={page} route={route} /><Header route={route} /><main>{view}</main><Footer /></>
}

createRoot(document.getElementById('root')).render(<App />)
