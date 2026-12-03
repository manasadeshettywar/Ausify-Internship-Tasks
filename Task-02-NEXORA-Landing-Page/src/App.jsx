
import './App.css'

const features = [
  {
    icon: '✦',
    title: 'AI-powered insights',
    description: 'Turn complex data into clear insights and make smarter decisions with AI.'
  },
  {
    icon: '◈',
    title: 'Project management',
    description: 'Organize tasks, manage projects and keep your entire team aligned.'
  },
  {
    icon: '↗',
    title: 'Performance analytics',
    description: 'Track productivity and understand your team performance in real time.'
  },
  {
    icon: '◎',
    title: 'Team collaboration',
    description: 'Bring conversations, updates and teamwork together in one place.'
  }
]

const steps = [
  ['01', 'Create your workspace', 'Set up your workspace and invite your team members.'],
  ['02', 'Manage your projects', 'Organize tasks, collaborate and track your progress.'],
  ['03', 'Grow with insights', 'Use AI-powered insights to improve your workflow.']
]

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <a className="brand" href="#">
          <span className="brand-icon">N</span>
          NEXORA
        </a>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#pricing">Pricing</a>
        </div>

        <div className="nav-actions">
          <a className="login-link" href="#pricing">Log in</a>
          <a className="button button-small" href="#pricing">Get started ↗</a>
        </div>
      </nav>

      <main>
        <section className="hero-section">
          <div className="hero-content">
            <div className="announcement">
              <span>✦</span> INTRODUCING NEXORA AI
              <span className="announcement-arrow">↗</span>
            </div>

            <h1>
              Work smarter.
              <br />
              <span>Achieve more.</span>
            </h1>

            <p className="hero-description">
              One powerful workspace to manage projects, empower your team
              and turn your ideas into extraordinary results.
            </p>

            <div className="hero-actions">
              <a href="#pricing" className="button">Start for free <span>↗</span></a>
              <a href="#features" className="secondary-button">Explore features <span>→</span></a>
            </div>

            <div className="hero-note">
              <span className="online-dot"></span>
              No credit card required
              <span className="note-divider">•</span>
              Free plan available
            </div>
          </div>

          <div className="dashboard-wrap">
            <div className="dashboard-glow"></div>
            <div className="dashboard">
              <div className="dashboard-top">
                <div className="dashboard-brand">
                  <span className="mini-brand">N</span>
                  <span>Workspace</span>
                </div>
                <div className="dashboard-user">
                  <span>●●●</span>
                  <span className="avatar">M</span>
                </div>
              </div>

              <div className="dashboard-body">
                <div className="dashboard-sidebar">
                  <span className="sidebar-active">▦ Overview</span>
                  <span>▤ Projects</span>
                  <span>◷ My tasks</span>
                  <span>◉ Analytics</span>
                  <span>⚙ Settings</span>
                </div>

                <div className="dashboard-main">
                  <div className="dashboard-heading">
                    <div>
                      <span className="eyebrow">MONDAY, DECEMBER 01</span>
                      <h3>Good morning, Alex 👋</h3>
                      <p>Here's what's happening with your workspace.</p>
                    </div>
                    <span className="period-select">This week⌄</span>
                  </div>

                  <div className="stats-grid">
                    <div className="stat-card">
                      <span>Active projects</span>
                      <strong>24</strong>
                      <small>↗ 12% this month</small>
                    </div>
                    <div className="stat-card">
                      <span>Tasks completed</span>
                      <strong>186</strong>
                      <small>↗ 18% this month</small>
                    </div>
                    <div className="stat-card">
                      <span>Team efficiency</span>
                      <strong>94%</strong>
                      <small>↗ 8% this month</small>
                    </div>
                  </div>

                  <div className="chart-card">
                    <div className="chart-heading">
                      <div>
                        <strong>Productivity overview</strong>
                        <p>Your team's weekly performance</p>
                      </div>
                      <span className="chart-label">+24.8%</span>
                    </div>
                    <div className="chart">
                      {[35, 55, 43, 70, 52, 83, 64, 94, 72, 100, 78, 88].map((height, index) => (
                        <div className="chart-column" key={index}>
                          <span style={{ height: `${height}%` }}></span>
                        </div>
                      ))}
                    </div>
                    <div className="chart-days">
                      <span>Mon</span><span>Tue</span><span>Wed</span>
                      <span>Thu</span><span>Fri</span><span>Sat</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="floating-card">
              <span className="floating-icon">✦</span>
              <div>
                <strong>AI insight generated</strong>
                <p>Your team's productivity is up 24.8%!</p>
              </div>
            </div>
          </div>
        </section>

        <section className="trusted-section">
          <p>POWERING TEAMS THAT THINK BIGGER</p>
          <div className="trusted-logos">
            <span>◈ vertex</span>
            <span>✳ layers</span>
            <span>◉ circle</span>
            <span>✦ horizon</span>
            <span>▰ prism</span>
          </div>
        </section>

        <section className="features-section section" id="features">
          <div className="section-heading">
            <span className="eyebrow">WHY NEXORA</span>
            <h2>Everything you need.<br /><span>All in one place.</span></h2>
            <p>Powerful tools designed to simplify your work and help your team do its best work.</p>
          </div>

          <div className="features-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <a href="#pricing">Learn more ↗</a>
              </article>
            ))}
          </div>
        </section>

        <section className="workflow-section section" id="how-it-works">
          <div className="section-heading">
            <span className="eyebrow">SIMPLE BY DESIGN</span>
            <h2>Get started in <span>three steps.</span></h2>
            <p>Less complexity, more clarity. Everything your team needs to get moving.</p>
          </div>

          <div className="steps-grid">
            {steps.map(([number, title, description]) => (
              <article className="step-card" key={number}>
                <span className="step-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="testimonial-section section" id="testimonials">
          <span className="eyebrow">CUSTOMER STORIES</span>
          <h2>Teams love working<br /><span>with NEXORA.</span></h2>
          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <blockquote>
              "NEXORA completely changed how our team works. We spend less time
              managing tasks and more time creating meaningful results."
            </blockquote>
            <div className="reviewer">
              <div className="review-avatar">JD</div>
              <div><strong>Jordan Davis</strong><p>Product Manager, Vertex</p></div>
            </div>
          </div>
        </section>

        <section className="pricing-section section" id="pricing">
          <div className="section-heading">
            <span className="eyebrow">SIMPLE PRICING</span>
            <h2>Plans that grow<br /><span>with your team.</span></h2>
            <p>Start free and upgrade when you're ready. No surprises.</p>
          </div>

          <div className="pricing-grid">
            <article className="price-card">
              <span className="plan-name">STARTER</span>
              <h3>Free</h3>
              <p>For individuals and small teams getting started.</p>
              <a className="price-button" href="#contact">Get started</a>
              <ul><li>✓ Up to 3 projects</li><li>✓ Basic task management</li><li>✓ Essential analytics</li></ul>
            </article>
            <article className="price-card featured-price">
              <span className="popular-tag">MOST POPULAR</span>
              <span className="plan-name">PROFESSIONAL</span>
              <h3>$19 <small>/ user / month</small></h3>
              <p>For growing teams ready to achieve more.</p>
              <a className="button price-button" href="#contact">Start free trial ↗</a>
              <ul><li>✓ Unlimited projects</li><li>✓ AI-powered insights</li><li>✓ Advanced analytics</li><li>✓ Priority support</li></ul>
            </article>
          </div>
        </section>

        <section className="final-cta section" id="contact">
          <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>Ready to work<br /> <span>smarter?</span></h2>
          <p>Bring your best ideas to life with NEXORA.</p>
          <a className="button" href="mailto:hello@nexora.example">Get started for free ↗</a>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#"><span className="brand-icon">N</span>NEXORA</a>
        <p>© 2026 NEXORA. Designed for better work.</p>
        <div><a href="#features">Features</a><a href="#pricing">Pricing</a><a href="#contact">Contact</a></div>
      </footer>
    </div>
  )
}

export default App
