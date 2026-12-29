import { PilotInvitation } from './pilot-invitation'

export function PilotSection() {
  return (
    <section className="section pilot" id="pilot-10" aria-labelledby="pilot-title">
      <div className="container pilot__grid">
        <div className="pilot__copy">
          <p className="eyebrow">
            <span className="eyebrow__rule" aria-hidden="true" />
            Pilot 10
          </p>
          <h2 id="pilot-title">Ten SMEs. A clearer view of AI.</h2>
          <p className="pilot__lead">
            BridgePoint is inviting 10 UK and Ireland SMEs to join the pilot of Shadow AI Register – alongside the
            accountants and MSPs who advise them.
          </p>
          <p>
            Pilot 10 is a chance to help shape a practical register for smaller organisations: one that makes AI use
            visible, rates data risk and records decisions your team can stand behind.
          </p>
          <ul className="pilot-points">
            <li>UK and Ireland SMEs</li>
            <li>10 SME places</li>
            <li>Pilot stage</li>
          </ul>
        </div>

        <PilotInvitation />
      </div>
    </section>
  )
}
