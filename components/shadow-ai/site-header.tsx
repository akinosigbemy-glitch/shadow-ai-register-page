'use client'

import { useEffect, useRef, useState } from 'react'

const NAV_LINKS = [
  { href: '#problem', label: 'The problem' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#advisers', label: 'For advisers' },
  { href: '#pilot-10', label: 'Pilot 10' },
  { href: '#pilot-faq', label: 'FAQ' },
]

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    if (!menuOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuRef.current?.querySelector('summary')?.focus()
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="container site-nav__inner">
        <a className="brand" href="#top" aria-label="BridgePoint — back to top">
          <span className="brand__mark" aria-hidden="true" />
          <span className="brand__name">BridgePoint</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="site-nav__actions">
          <a className="btn btn--gold btn--small nav-cta" href="#pilot-10">
            Join Pilot 10
          </a>

          <details
            className="mobile-menu"
            ref={menuRef}
            open={menuOpen}
            onToggle={(event) => setMenuOpen(event.currentTarget.open)}
          >
            <summary>
              <span>Menu</span>
              <span className="menu-icon" aria-hidden="true">
                <span />
                <span />
              </span>
            </summary>
            <nav className="mobile-menu__panel" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              ))}
              <a className="btn btn--gold mobile-menu__cta" href="#pilot-10" onClick={closeMenu}>
                Join Pilot 10
              </a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}
