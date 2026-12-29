import { ArrowRightIcon } from './icons'

const ADVISER_POINTS = [
  {
    title: 'A repeatable structure',
    description: 'List tools, rate data risk and record decisions in the same way for every SME client.',
  },
  {
    title: 'A shared vocabulary',
    description: 'Use one plain set of decisions – Approve, Review or Blocked – in client conversations.',
  },
  {
    title: 'Evidence to act on',
    description: 'Leave each conversation with an AI inventory and policy to export and review.',
  },
]

export function AdvisersSection() {
  return (
    <section className="section advisers" id="advisers" aria-labelledby="advisers-title">
      <div className="container advisers__grid">
        <div className="advisers__copy">
          <p className="eyebrow eyebrow--on-dark">
            <span className="eyebrow__rule" aria-hidden="true" />
            For accountants and MSPs
          </p>
          <h2 id="advisers-title">A clearer AI conversation for every SME you advise.</h2>
          <p className="advisers__lead">
            Accountants and managed service providers are often the trusted advisers to UK and Ireland SMEs. Shadow
            AI Register gives you a simple structure for the AI question – without needing to become an AI specialist.
          </p>
          <p>
            Use the register to turn scattered tool use into a documented discussion about data risk, clear decisions
            and the policy that follows.
          </p>
          <a className="text-link" href="#pilot-10">
            Explore Pilot 10
            <ArrowRightIcon size={17} />
          </a>
        </div>

        <div className="adviser-panel">
          <p className="adviser-panel__label">What the register gives you</p>
          <ul className="adviser-list">
            {ADVISER_POINTS.map((point) => (
              <li key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
