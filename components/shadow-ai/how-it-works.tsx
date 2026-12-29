import { ExportIcon } from './icons'

export function HowItWorks() {
  return (
    <section className="section how" id="how-it-works" aria-labelledby="how-title">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <p className="eyebrow">
              <span className="eyebrow__rule" aria-hidden="true" />
              How the register works
            </p>
            <h2 id="how-title">Three steps from shadow to sightline.</h2>
          </div>
          <div className="section-head__intro">
            <p>
              Shadow AI Register turns scattered tool use into one clear record. The process is deliberately simple:
              list, rate, decide and document.
            </p>
          </div>
        </div>

        <ol className="steps">
          <li className="step">
            <span className="step__number" aria-hidden="true">
              01
            </span>
            <p className="step__label">Discover</p>
            <h3>List the tools</h3>
            <p>Capture every AI tool in use – formally or informally – noting who uses it and the work it supports.</p>
          </li>
          <li className="step">
            <span className="step__number" aria-hidden="true">
              02
            </span>
            <p className="step__label">Assess</p>
            <h3>Rate the data risk</h3>
            <p>
              Review what information each tool touches, from public content to client, commercial or personal data.
            </p>
          </li>
          <li className="step">
            <span className="step__number" aria-hidden="true">
              03
            </span>
            <p className="step__label">Decide and document</p>
            <h3>Record decisions and export</h3>
            <p>
              Mark each tool <strong>Approve</strong>, <strong>Review</strong> or <strong>Blocked</strong>, then export
              your AI inventory and policy.
            </p>
            <span className="sr-only" id="decision-options-label">
              Decision options:
            </span>
            <ul className="step__chips" aria-labelledby="decision-options-label">
              <li>
                <span className="decision decision--approve">Approve</span>
              </li>
              <li>
                <span className="decision decision--review">Review</span>
              </li>
              <li>
                <span className="decision decision--blocked">Blocked</span>
              </li>
            </ul>
            <p className="step__export">
              <ExportIcon size={16} />
              <span>Exports: AI inventory + policy</span>
            </p>
          </li>
        </ol>
      </div>
    </section>
  )
}
