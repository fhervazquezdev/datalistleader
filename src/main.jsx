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
const serviceDetails = {
  'Real Estate': { image: '/media/residential-background-2.png', focus: 'Properties, borrowers, and opportunities', extras: ['Real Estate Investors', 'Renters', 'Reverse Mortgages', 'VA and FHA Loans', 'Vacant Property', 'Late Mortgage'] },
  Business: { image: '/media/Business-Leads-Data-List-Leader.png', focus: 'Decision-makers, companies, and growth signals', extras: ['Companies by SIC and NAICS Codes', 'Manufacturing Businesses', 'Minority / Gender Owned', 'New Businesses', 'Non-Profit Organizations / Charity', 'Public or Privately Owned'] },
  Consumer: { image: '/media/bg-services-01.jpg', focus: 'Households, lifestyles, and consumer signals', extras: ['Active Investors', 'Affluent Households', 'Automotive Owners', 'Credit Card Holders', 'Donors to Charities', 'Home Improvement'] },
  Debt: { image: '/media/bg-services-02.jpg', focus: 'Debt types, financial situations, and timing', extras: ['Payday Loans', 'Personal Loan Debt', 'Small Business Loans', 'State Tax Lien Debt', 'Automotive Debt', 'Consumer Debt'] },
}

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
  const detail = serviceDetails[category.label]
  return <>
    <section className={`service-hero service-hero--${category.accent}`}>
      <div className="service-hero-shape" aria-hidden="true"></div>
      <div className="shell service-hero-grid"><div className="service-hero-copy"><span className="eyebrow"><Icon size={15} /> {detail.focus}</span><h1>{page.title} built around your next move.</h1><p>{page.description}</p><div className="service-hero-actions"><Link to="/contact/" className="button">Get a free quote <ArrowRight size={18} /></Link><a href="tel:+18775003282"><Phone size={16} /> (877) 500-3282</a></div><div className="service-proof"><span><ShieldCheck size={16} /> Verified contact data</span><span><MapPin size={16} /> Market-level targeting</span></div></div><div className="service-hero-image"><img src={detail.image} alt={`${category.label} data and list targeting`} /><div><Icon size={28} /><span>Precision audiences</span></div></div></div>
    </section>
    <section className="service-intro"><div className="shell service-intro-grid"><div><span className="eyebrow eyebrow--dark">A better starting point</span><h2>Find the right audience. Then make it yours.</h2></div><p>Every list begins with your campaign goals. Choose a market, layer the attributes that matter, and receive complete contact information for the people or businesses you need to reach.</p><div className="service-intro-points"><span><Check size={17} /> Location and geography</span><span><Check size={17} /> Custom audience filters</span><span><Check size={17} /> Mail and phone data</span></div></div></section>
    <section className="service-products"><div className="shell"><div className="service-section-head"><div><span className="eyebrow eyebrow--dark">Explore the options</span><h2>{category.label} lists for focused outreach.</h2></div><p>Select a list to explore its available filters, or contact us to build a custom audience.</p></div><div className="service-product-grid">{category.items.map((slug, index) => { const item = pageBySlug[slug]; return <Link to={item.path} key={slug} className="service-product-card"><span>{String(index + 1).padStart(2, '0')}</span><h3>{item.title}</h3><p>{item.description}</p><div>Explore list <ArrowRight size={16} /></div></Link> })}</div></div></section>
    <section className="service-options"><div className="shell service-options-grid"><div><span className="eyebrow">More ways to target</span><h2>Need something more specific?</h2><p>Not every campaign fits into a preset. Tell us who you want to reach and we’ll help identify the data most appropriate for your marketing goals.</p><Link to="/contact/" className="text-link">Talk with a list specialist <ArrowRight size={17} /></Link></div><div className="service-option-list">{detail.extras.map((item) => <span key={item}><Check size={15} /> {item}</span>)}</div></div></section>
    <section className={`service-closing service-closing--${category.accent}`}><div className="shell"><div><span className="eyebrow">Made for your campaign</span><h2>Ready to define your audience?</h2><p>Get a free consultation and a fast quote for the list that fits your goals.</p></div><Link to="/contact/" className="button button--light">Request a free quote <ArrowRight size={18} /></Link></div></section>
  </>
}

function ContactPage() {
  return <><section className="contact-hero"><div className="shell contact-hero-grid"><div><span className="eyebrow"><Mail size={14} /> Contact Data List Leader</span><h1>Let’s talk about the audience you need to reach.</h1><p>Ready for a quote? Our team can help you shape a targeted list for your next marketing campaign.</p></div><div className="contact-hero-card"><span>Start here</span><a href="tel:+18775003282"><Phone size={19} />(877) 500-DATA</a><a href="mailto:info@datalistleader.com"><Mail size={18} />info@datalistleader.com</a></div></div></section><section className="contact-main"><div className="shell contact-grid"><div className="contact-callout"><span className="eyebrow eyebrow--dark">Free list consultation</span><h2>Tell us about your next campaign.</h2><p>Share the audience, market, or offer you have in mind. We’ll help you identify the right data and provide a free quote.</p><a className="button" href="mailto:info@datalistleader.com?subject=Free%20Data%20List%20Quote">Email for a free quote <ArrowRight size={18} /></a><p className="contact-small">Prefer to talk it through? Call us toll-free.</p></div><div className="contact-details"><article><span className="contact-detail-icon"><Phone size={19} /></span><h3>Call us</h3><p>Toll-Free: <a href="tel:+18775003282">1 (877) 500-DATA (3282)</a><br />Fax: <a href="tel:+18776950217">1-877-695-0217</a></p><div className="contact-extensions"><span>Ziggy · #106</span><span>Haley · #107</span><span>Jeff · #108</span><span>Devin · #109</span></div></article><article><span className="contact-detail-icon"><Mail size={19} /></span><h3>Operating hours</h3><p><strong>Monday–Friday</strong><br />9 am – 6 pm PST</p><p><strong>Saturday–Sunday</strong><br />By appointment</p></article></div></div></section><section className="contact-bottom"><div className="shell"><span className="eyebrow">Here when you need us</span><h2>A focused list starts with a simple conversation.</h2><a href="tel:+18775003282">Call (877) 500-3282 <ArrowRight size={18} /></a></div></section></>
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

function AboutPage() {
  const principles = [
    ['Quality data', 'We are committed to providing the highest level of quality data in the industry. Our data is authenticated using multiple 3rd party validation services to increase the accuracy of contact information. This ensures clients can maximize their return on investment.'],
    ['Amazing service', 'From start to finish, we strive to provide the best customer service possible. It’s important to us that we are available and responsive to all requests and questions. Our knowledgeable and friendly staff are available to assist whenever needed.'],
    ['Free resources', 'So you’ve got your data…now what? At Data List Leader, we are happy to provide you with contact information for additional direct marketing resources…for free! These resources can assist you with auto-dialing, emailing, printing, and mailing services.'],
    ['True partners', 'We understand that for our company to be successful, our clients need to be successful using our data. For that reason, we think of ourselves as business partners; eager to provide highly targeted data to help you reach your target audience!'],
  ]
  const steps = [
    'Clients contact us to discuss their data needs and the type of individuals or businesses they are interested in reaching.',
    'Once we understand your audience, we identify the data that would be most appropriate to achieve your marketing goals.',
    'We send over the data lists containing complete contact information of individuals or businesses that fit your audience requirements.',
    'Our business relationship continues long after receiving your list. We will be here throughout every step of your marketing campaign.',
  ]
  return <>
    <section className="about-hero">
      <div className="about-hero-lines" aria-hidden="true"></div>
      <div className="shell about-hero-grid">
        <div className="about-hero-copy">
          <span className="eyebrow"><Sparkles size={14} /> About Data List Leader</span>
          <h1>Data that works harder for <em>your</em> business.</h1>
          <p>We combine thoughtful targeting with attentive service to help you reach the people and businesses that matter to your next campaign.</p>
          <div className="about-hero-actions"><Link to="/contact/" className="button">Start a conversation <ArrowRight size={18} /></Link><a href="tel:+18775003282" className="about-phone-link"><Phone size={16} /> (877) 500-3282</a></div>
        </div>
        <div className="about-hero-visual">
          <img src="/media/bg-services-01.jpg" alt="Team collaborating around marketing data" />
          <div className="about-visual-caption"><span>Built with intention</span><strong>Targeting + service</strong></div>
          <div className="about-visual-chip"><ShieldCheck size={20} /><span>Quality-led<br />data partner</span></div>
        </div>
      </div>
    </section>
    <section className="about-intro shell">
      <div className="about-intro-label"><span>01</span><p>Who we are</p></div>
      <div className="about-intro-copy"><h2>Your campaign deserves more than a list.</h2><p>We take pride in truly partnering with our clients to understand their business goals and deliver leads that perfectly align with each unique business offering. It’s our promise that we will provide the highest quality leads available to the industry at affordable prices to maximize your return on investment.</p></div>
      <div className="about-intro-note"><Check size={19} /><p>Our clients’ success is the measure of our own.</p></div>
    </section>
    <section className="about-principles">
      <div className="shell">
        <div className="about-section-heading"><span className="eyebrow eyebrow--dark">What guides us</span><h2>The details matter. So does the relationship.</h2><p>We have committed ourselves to providing the highest level of customer service and support in the industry—because useful data is only the beginning.</p></div>
        <div className="about-principle-grid">{principles.map(([title, copy], index) => <article className="about-principle" key={title}><span className="about-principle-number">0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </div>
    </section>
    <section className="about-work">
      <div className="shell about-work-grid">
        <div className="about-work-intro"><span className="eyebrow">How we work</span><h2>A clearer route from idea to audience.</h2><p>Our process is collaborative and built to keep your campaign moving.</p><img src="/media/bg-services-02.jpg" alt="Marketing team planning an audience strategy" /></div>
        <ol className="about-steps">{steps.map((copy, index) => <li key={copy}><span>{String(index + 1).padStart(2, '0')}</span><p>{copy}</p></li>)}</ol>
      </div>
    </section>
    <section className="about-closing"><div className="about-closing-orb" aria-hidden="true"></div><div className="shell about-closing-inner"><div><span className="eyebrow">A partner beyond delivery</span><h2>Let’s make your next outreach count.</h2><p>It’s not enough for us to offer highly targeted, quality leads at affordable prices. We’re here throughout every step of your marketing campaign.</p></div><div className="about-closing-actions"><Link to="/contact/" className="button button--light">Get a free quote <ArrowRight size={18} /></Link><a href="mailto:info@datalistleader.com">info@datalistleader.com <ArrowRight size={15} /></a></div></div></section>
  </>
}

function App() {
  const [route, setRoute] = useState(() => window.location.pathname.endsWith('/') ? window.location.pathname : `${window.location.pathname}/`)
  useEffect(() => { const sync = () => setRoute(window.location.pathname.endsWith('/') ? window.location.pathname : `${window.location.pathname}/`); window.addEventListener('popstate', sync); return () => window.removeEventListener('popstate', sync) }, [])
  const page = pageByPath[route] || pageByPath['/']
  const category = categoryByPath[route]
  const view = useMemo(() => route === '/' ? <HomePage /> : category ? <CategoryPage category={category} page={page} /> : page.slug === 'about' ? <AboutPage /> : page.slug === 'contact' ? <ContactPage /> : <StandardPage page={page} />, [route, page, category])
  return <><Meta page={page} route={route} /><Header route={route} /><main>{view}</main><Footer /></>
}

createRoot(document.getElementById('root')).render(<App />)
