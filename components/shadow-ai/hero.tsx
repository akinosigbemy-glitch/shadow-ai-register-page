import { ArrowDownIcon, ExportIcon } from './icons'

const STATS = [
  { value: '12', label: 'Tools listed' },
  { value: '6', label: 'Approve' },
  { value: '4', label: 'Review' },
  { value: '2', label: 'Blocked' },
]

const REGISTER_ROWS = [
  { tool: 'AI writing assistant', risk: 'Low', meter: 'low', decision: 'Approve', modifier: 'approve' },
  { tool: 'Meeting transcription', risk: 'High', meter: 'high', decision: 'Review', modifier: 'review' },
  { tool: 'Image generator', risk: 'Medium', meter: 'medium', decision: 'Blocked', modifier: 'blocked' },
]

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--on-dark">
            <span className="eyebrow__rule" aria-hidden="true" />
            BridgePoint pilot · UK and Ireland
          </p>
          <h1 id="hero-title">
            Know <em>every</em>
            <br />
            AI tool your
            <br />
            team is using.
          </h1>
          <p className="hero__lead">
            Shadow AI Register is a BridgePoint pilot: a calm, practical way for UK and Ireland SMEs to see the AI
            tools in use, understand the data risk and record clear decisions.
          </p>
          <div className="hero__actions">
            <a className="btn btn--gold" href="#how-it-works">
              See how the register works
              <ArrowDownIcon size={18} />
            </a>
            <a className="btn btn--ghost" href="#pilot-10">
              Join the Pilot 10
            </a>
          </div>
          <p className="hero__meta">Pilot project page by Gbemisola Akinosi, BridgePoint.</p>
        </div>

        <div className="hero__visual">
          <aside className="register-card" aria-labelledby="summary-title">
            <div className="register-card__header">
              <div>
                <p className="card-kicker">Shadow AI Register</p>
                <h2 className="card-title" id="summary-title">
                  Register at a glance
                </h2>
              </div>
              <span className="tag tag--illustrative">Illustrative</span>
            </div>

            <dl className="summary-stats">
              {STATS.map((stat) => (
                <div className="stat" key={stat.label}>
                  <dt className="stat-label">{stat.label}</dt>
                  <dd className="stat-value">{stat.value}</dd>
                </div>
              ))}
            </dl>

            <div className="risk-bar" aria-hidden="true">
              <span className="risk-bar__approve" />
              <span className="risk-bar__review" />
              <span className="risk-bar__blocked" />
            </div>

            <div className="register-table" role="table" aria-label="Illustrative register entries">
              <div className="register-row register-row--head" role="row">
                <span role="columnheader">Tool</span>
                <span role="columnheader">Data risk</span>
                <span role="columnheader">Decision</span>
              </div>
              {REGISTER_ROWS.map((row) => (
                <div className="register-row" role="row" key={row.tool}>
                  <span className="row-tool" role="cell">
                    {row.tool}
                  </span>
                  <span className="row-risk" role="cell">
                    <span className={`risk-meter risk-meter--${row.meter}`} aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    {row.risk}
                  </span>
                  <span className="row-decision" role="cell">
                    <span className={`decision decision--${row.modifier}`}>{row.decision}</span>
                  </span>
                </div>
              ))}
            </div>

            <div className="register-card__footer">
              <span className="card-export">
                <ExportIcon size={15} />
                Export
              </span>
              <span className="card-export-value">AI inventory + policy</span>
            </div>
            <p className="card-footnote">Illustrative example data only.</p>
          </aside>
        </div>
      </div>

      <div className="container hero__foot">
        <ul className="hero__facts">
          <li>For UK and Ireland SMEs</li>
          <li>Built for accountants and MSPs</li>
          <li>Pilot stage · 10 SME places</li>
        </ul>
      </div>
    </section>
  )
}
