import { DataExposureIcon, DecisionTrailIcon, QuietAdoptionIcon } from './icons'

const PROBLEMS = [
  {
    title: 'Quiet adoption',
    description: 'AI tools arrive through individual sign-ups and everyday experiments, not through a planned rollout.',
    Icon: QuietAdoptionIcon,
  },
  {
    title: 'Unclear data exposure',
    description:
      'Client details, contracts, employee information and commercial plans can be pasted into tools nobody has assessed.',
    Icon: DataExposureIcon,
  },
  {
    title: 'No decision trail',
    description:
      'Without a shared record, it is hard to show what is approved, what needs review and what should be blocked.',
    Icon: DecisionTrailIcon,
  },
]

export function ProblemSection() {
  return (
    <section className="section problem" id="problem" aria-labelledby="problem-title">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <p className="eyebrow">
              <span className="eyebrow__rule" aria-hidden="true" />
              The problem
            </p>
            <h2 id="problem-title">The tools are already in use. The register is missing.</h2>
          </div>
          <div className="section-head__intro">
            <p>
              Staff adopt AI quietly to draft, summarise, research and create. It often starts with good intentions:
              saving time, improving work, getting more done.
            </p>
            <p>
              Without a shared register, leaders cannot see which tools are in use, what data is being shared, or
              whether anyone has assessed the risk. That gap is shadow AI.
            </p>
          </div>
        </div>

        <div className="problem-grid">
          {PROBLEMS.map(({ title, description, Icon }) => (
            <article className="problem-item" key={title}>
              <span className="problem-icon" aria-hidden="true">
                <Icon size={22} strokeWidth="1.6" />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>

        <div className="problem-statement">
          <p>
            The goal isn’t to stop AI. It’s to make it <em>visible</em>, assessable and governed.
          </p>
          <p className="problem-statement__aside">Start with a register</p>
        </div>
      </div>
    </section>
  )
}
