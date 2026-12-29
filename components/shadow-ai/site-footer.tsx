export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a className="brand" href="#top" aria-label="BridgePoint — back to top">
            <span className="brand__mark" aria-hidden="true" />
            <span className="brand__name">BridgePoint</span>
          </a>
          <p>Shadow AI Register is a pilot project by Gbemisola Akinosi, BridgePoint.</p>
        </div>
        <div className="footer__note">
          <p>A pilot for UK and Ireland SMEs, accountants and MSPs. It is not a live product.</p>
        </div>
        <nav className="footer__nav" aria-label="Footer">
          <a href="#problem">The problem</a>
          <a href="#how-it-works">How it works</a>
          <a href="#advisers">For advisers</a>
          <a href="#pilot-10">Pilot 10</a>
        </nav>
      </div>
      <div className="container footer__base">
        <p>Pilot project page · BridgePoint</p>
        <p>Shadow AI Register</p>
      </div>
    </footer>
  )
}
