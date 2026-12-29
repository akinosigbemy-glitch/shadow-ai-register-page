import { AdvisersSection } from '@/components/shadow-ai/advisers-section'
import { Hero } from '@/components/shadow-ai/hero'
import { HowItWorks } from '@/components/shadow-ai/how-it-works'
import { PilotFaq } from '@/components/shadow-ai/pilot-faq'
import { PilotSection } from '@/components/shadow-ai/pilot-section'
import { ProblemSection } from '@/components/shadow-ai/problem-section'
import { SiteFooter } from '@/components/shadow-ai/site-footer'
import { SiteHeader } from '@/components/shadow-ai/site-header'

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <div className="pilot-bar">
        <div className="container pilot-bar__inner">
          <p className="pilot-bar__label">Pilot project page</p>
          <p className="pilot-bar__byline">by Gbemisola Akinosi, BridgePoint</p>
        </div>
      </div>

      <SiteHeader />

      <main id="main-content">
        <Hero />
        <ProblemSection />
        <HowItWorks />
        <AdvisersSection />
        <PilotSection />
        <PilotFaq />
      </main>

      <SiteFooter />
    </>
  )
}
