export function PilotFaq() {
  return (
    <section className="section faq" id="pilot-faq" aria-labelledby="faq-title">
      <div className="container faq__inner">
        <div className="faq__head">
          <p className="eyebrow">
            <span className="eyebrow__rule" aria-hidden="true" />
            Pilot 10 · FAQ
          </p>
          <h2 id="faq-title">A few questions before you join.</h2>
          <p className="faq__intro">
            Short answers on who Pilot 10 is for, what taking part involves and what you leave with.
          </p>
        </div>

        <div className="faq__list">
          <article className="faq-item">
            <h3>Who is Pilot 10 for?</h3>
            <p>
              UK and Ireland SMEs that want a clearer view of the AI tools their teams already use – whether adopted
              formally or quietly. The accountants and MSPs who advise them are welcome alongside. There are 10 SME
              places.
            </p>
          </article>
          <article className="faq-item">
            <h3>What do participants do?</h3>
            <p>
              Participants use the register in their own organisation: list the AI tools in use, rate the data risk
              attached to each, record an <strong>Approve</strong>, <strong>Review</strong> or{' '}
              <strong>Blocked</strong> decision, and feed back on what felt clear, useful or missing.
            </p>
          </article>
          <article className="faq-item">
            <h3>What do participants receive at the end?</h3>
            <p>
              An AI inventory and policy export setting out the tools listed, the data risk rating for each and the
              decisions recorded. The pilot is still taking shape, so the output may develop as we learn from
              participants.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
