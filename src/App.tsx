import './App.css'

const stats = [
  { label: 'Projects Generated', value: '$8M+' },
  { label: 'Active Remodelers', value: '12' },
  { label: 'Avg Cost Per Lead', value: '$39' },
]

const caseStudies = [
  {
    id: 'OC',
    title: 'Orange County Kitchen Specialist',
    spend: '$70,000',
    revenue: '$2,100,000',
    cpl: '$39',
    range: '$15K–$80K',
    quote: 'We used to hope for leads. Now we plan revenue months in advance.',
    person: 'Mike R., Owner',
    accent: 'blue',
  },
  {
    id: 'LA',
    title: 'Los Angeles Bath & Kitchen Remodeler',
    spend: '$45,000',
    revenue: '$1,350,000',
    cpl: '$42',
    range: '$25K–$95K',
    quote: 'Finally, a marketing partner that actually understands high-end remodeling.',
    person: 'Jennifer K., VP Sales',
    accent: 'green',
  },
  {
    id: 'ADU',
    title: 'OC ADU Design-Build Firm',
    spend: '$32,000',
    revenue: '$890,000',
    cpl: '$51',
    range: '$120K–$280K',
    quote: "We 3x'd our ADU pipeline in 6 months. Game changer.",
    person: 'David L., Founder',
    accent: 'purple',
  },
]

const steps = [
  {
    title: 'Find Ready Homeowners',
    body:
      'We identify the exact zip codes and buyer-intent search terms where homeowners are actively looking for kitchen, bath, and ADU remodels in LA & OC.',
  },
  {
    title: 'Create Irresistible Offers',
    body:
      'We craft compelling offers that attract premium homeowners ready to invest $30K+—and filter out tire-kickers automatically.',
  },
  {
    title: 'Convert Clicks to Calls',
    body:
      'City-specific landing pages built with your branding, reviews, and proof to earn trust instantly and get consultations on your calendar.',
  },
  {
    title: 'Stay Top of Mind',
    body:
      'Smart retargeting across Facebook and Instagram keeps your brand in front of interested homeowners until they are ready to book.',
  },
]

const pricing = [
  { threshold: '$30K Profit', fee: '$5K Fee', featured: false },
  { threshold: '$60K Profit', fee: '$7.5K Fee', featured: true, badge: 'MOST POPULAR' },
  { threshold: '$100K+ Profit', fee: '$10K + 10%', footnote: 'of profit above $100K', featured: false },
]

const startSteps = [
  {
    title: 'Book a Free Revenue Audit',
    copy:
      'We analyze your offer, current marketing, and market potential in LA & OC—no commitment required.',
  },
  {
    title: 'Get Your Custom Strategy',
    copy:
      'You receive a complete plan: targeting, offers, landing pages, and retargeting tailored to your market.',
  },
  {
    title: 'Launch With Confidence',
    copy:
      "You only pay when we perform. If you don't profit, you don't pay. It's that simple.",
  },
]

const proofPoints = [
  { title: 'Service Area Details', copy: 'Prioritized ZIP codes, service radius, and minimum job size.' },
  { title: 'Proof & Credentials', copy: 'Project photos, reviews, and financing options (if offered).' },
  { title: 'Technical Access', copy: 'Google tools, website/CMS, phone systems, and call tracking.' },
  { title: 'Fast Follow-Up System', copy: 'We help you build a 5-minute response workflow with 7 touches in 7 days.' },
]

const faqs = [
  {
    question: 'How fast can I expect results?',
    answer: 'Most clients see qualified leads in 30–90 days depending on your current presence and market conditions.',
  },
  {
    question: 'Do you work with every remodeler?',
    answer: 'No. We only partner with established kitchen, bath, and ADU remodelers in LA & OC closing $30K+ projects.',
  },
  {
    question: "What if I'm already running ads?",
    answer: "Great. We'll audit your campaigns, tighten targeting, and convert more traffic with city-specific landing pages.",
  },
  {
    question: 'What platforms do you use?',
    answer: 'High-intent Google Search campaigns, custom landing pages, and retargeting across Facebook and Instagram.',
  },
  {
    question: 'How involved do I need to be?',
    answer: 'Minimal day-to-day. You handle fast follow-up and project delivery—we manage strategy, ads, and optimization.',
  },
  {
    question: 'What makes you different from other PPC agencies?',
    answer: 'Performance-based pricing, remodeling-only focus, and $8M+ in tracked revenue—not just clicks or leads.',
  },
  {
    question: 'Do I keep the ad assets and data?',
    answer: 'Yes. You own all landing pages, ad accounts, and performance data. We believe in full transparency.',
  },
  {
    question: 'Will you flood us with junk leads?',
    answer: 'No. We pre-qualify every inquiry for budget, timeline, decision-maker, and LA/OC location before it hits your calendar.',
  },
]

const CTA_PRIMARY = 'Book Your Free Revenue Audit →'
const CTA_SECONDARY = '📞 Call (951) 775-0050'

function App() {
  return (
    <div className="app-shell">
      <header className="nav">
        <div className="logo">Remodel PPC</div>
        <nav>
          <a href="#case-studies">Case Studies</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#pricing">Pricing</a>
          <a className="nav-phone" href="tel:9517750050">
            <span role="img" aria-hidden="true">
              📞
            </span>
            (951) 775-0050
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="hero">
          <div className="hero-content">
            <div className="badge">⚡ Limited to 3 New Clients This Quarter • 2 Spots Remaining</div>
            <h1>Generate $2M+ in Kitchen Remodeling Projects from $70K in Ad Spend</h1>
            <p className="hero-subhead">
              Performance PPC that turns homeowner intent into scheduled consultations for Kitchens, Baths & ADUs in Los
              Angeles & Orange County.
            </p>
            <p className="hero-copy">
              Stop guessing. Start booking $30K+ remodels on demand — with exclusive leads, your brand, your reviews.
            </p>
            <div className="cta-row">
              <a className="cta primary" href="#book">
                {CTA_PRIMARY}
              </a>
              <a className="cta secondary" href="tel:9517750050">
                {CTA_SECONDARY}
              </a>
            </div>
            <div className="trust-row">
              <span>✓ No Retainers</span>
              <span>✓ No Profit = No Fee</span>
              <span>✓ $2M+ Proven System</span>
            </div>
          </div>
        </section>

        <section className="stats">
          {stats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </section>

        <section className="problem">
          <h2>Ads Shouldn&apos;t Feel Like a Gamble</h2>
          <p>
            If you&apos;ve spent money on SEO, Google Ads, or Facebook Leads—and still feel like you&apos;re guessing—you&apos;re not
            alone. Most remodelers waste thousands on tire-kickers and unqualified leads.
          </p>
        </section>

        <section id="case-studies" className="case-studies">
          <header>
            <h2>Real Remodelers. Real Revenue.</h2>
            <p>LA & OC contractors generating predictable project pipelines</p>
          </header>
          <div className="card-grid">
            {caseStudies.map((study) => (
              <article key={study.title} className={`case-card ${study.accent}`}>
                <div className="case-chip">{study.id}</div>
                <h3>{study.title}</h3>
                <div className="stars">★★★★★</div>
                <dl>
                  <div>
                    <dt>Ad Spend</dt>
                    <dd>{study.spend}</dd>
                  </div>
                  <div>
                    <dt>Revenue Generated</dt>
                    <dd className="highlight">{study.revenue}</dd>
                  </div>
                  <div>
                    <dt>Avg CPL</dt>
                    <dd>{study.cpl}</dd>
                  </div>
                  <div>
                    <dt>Project Range</dt>
                    <dd>{study.range}</dd>
                  </div>
                </dl>
                <blockquote>
                  “{study.quote}”
                  <cite>— {study.person}</cite>
                </blockquote>
              </article>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="steps">
          <header>
            <h2>The Remodel Revenue Engine™</h2>
            <p>A proven 4-step system built from $2M+ in tested ad data</p>
          </header>
          <div className="card-grid steps-grid">
            {steps.map((step, index) => (
              <article key={step.title}>
                <div className="step-number">{index + 1}</div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="pricing" className="pricing">
          <header>
            <h2>Only Pay When You Profit</h2>
            <p>Transparent, performance-linked pricing. No retainers. No risk.</p>
            <div className="guarantee">✓ No Profit = No Fee Guarantee</div>
          </header>
          <div className="pricing-grid">
            {pricing.map((tier) => (
              <article key={tier.threshold} className={tier.featured ? 'featured' : ''}>
                {tier.badge && <div className="badge-pill">{tier.badge}</div>}
                <div className="tier-value">{tier.threshold}</div>
                <div className="tier-fee">{tier.fee}</div>
                {tier.footnote && <small>{tier.footnote}</small>}
              </article>
            ))}
          </div>
          <div className="profit-box">
            <h3>How We Calculate Profit</h3>
            <p>
              Revenue minus job-cost line items (materials, subs, direct labor specific to the project) excluding
              overhead. Attribution window is 60 days from first contact.
            </p>
            <small>Example: $100K project − $60K costs = $40K profit → You pay $5K fee.</small>
          </div>
        </section>

        <section className="getting-started" id="book">
          <header>
            <h2>Get Started in 3 Simple Steps</h2>
          </header>
          <div className="card-grid start-grid">
            {startSteps.map((step, index) => (
              <article key={step.title}>
                <div className="step-number">{index + 1}</div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </article>
            ))}
          </div>
          <div className="system-card">
            <h3>What Makes This System Work</h3>
            <p>Our proven process needs your team&apos;s partnership to maximize results. Here is what we align on.</p>
            <div className="proof-grid">
              {proofPoints.map((point) => (
                <div key={point.title} className="proof-card">
                  <h4>{point.title}</h4>
                  <p>{point.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="faq">
          <header>
            <h2>Frequently Asked Questions</h2>
          </header>
          <div className="faq-list">
            {faqs.map((item) => (
              <article key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="final-cta">
          <h2>Ready to Build Your Remodel Revenue Engine™?</h2>
          <p>Book your free strategy audit. No commitment. No retainers. Just results.</p>
          <div className="cta-row">
            <a className="cta primary" href="#book">
              {CTA_PRIMARY}
            </a>
            <a className="cta secondary" href="tel:9517750050">
              {CTA_SECONDARY}
            </a>
          </div>
          <small>⚡ Currently working with 12 remodelers • Limited to 3 new clients per quarter</small>
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <div className="logo">Remodel PPC</div>
          <p>Performance marketing for premium remodelers in Los Angeles & Orange County.</p>
        </div>
        <div>
          <h4>Contact</h4>
          <p>(951) 775-0050</p>
          <p>Corona, California</p>
        </div>
        <div>
          <h4>Services</h4>
          <p>Kitchen Remodels</p>
          <p>Bathroom Remodels</p>
          <p>ADU Construction</p>
        </div>
        <div>
          <h4>Legal</h4>
          <p>Terms & Conditions</p>
          <p>Privacy Policy</p>
          <p>Disclaimer</p>
        </div>
      </footer>

      <div className="footer-note">
        <p>
          By submitting forms, you agree to receive calls, emails, and SMS from Remodel PPC. Consent not a condition of
          purchase. Message/data rates may apply.
        </p>
        <p>© {new Date().getFullYear()} Remodel PPC. All rights reserved.</p>
      </div>
    </div>
  )
}

export default App
