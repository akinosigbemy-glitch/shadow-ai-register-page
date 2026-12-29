'use client'

import { useEffect, useRef } from 'react'
import { ArrowRightIcon, CloseIcon } from './icons'

export function PilotInvitation() {
  const dialogRef = useRef<HTMLDialogElement>(null)

  const openDialog = () => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal()
    } else {
      dialog.setAttribute('open', '')
    }

    document.body.classList.add('dialog-open')
  }

  const closeDialog = () => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (typeof dialog.close === 'function') {
      dialog.close()
    } else {
      dialog.removeAttribute('open')
      document.body.classList.remove('dialog-open')
    }
  }

  const handleClose = () => {
    document.body.classList.remove('dialog-open')
  }

  useEffect(() => {
    return () => {
      document.body.classList.remove('dialog-open')
    }
  }, [])

  return (
    <>
      <aside className="invitation-card" aria-labelledby="invitation-title">
        <span className="invitation-card__watermark" aria-hidden="true">
          10
        </span>
        <div className="invitation-card__top">
          <span className="invitation-card__label">Pilot 10 invitation</span>
          <span className="invitation-card__count">10 places</span>
        </div>
        <p className="invitation-card__kicker">You’re invited</p>
        <h3 id="invitation-title">Join the Pilot 10.</h3>
        <p className="invitation-card__body">
          Help shape a calmer way for SMEs to see, assess and govern the AI tools already in use.
        </p>
        <button className="btn btn--gold btn--wide" type="button" onClick={openDialog}>
          Join the Pilot 10
          <ArrowRightIcon size={18} />
        </button>
        <p className="invitation-card__note">
          No contact details are collected on this page. Pilot project – not a live product.
        </p>
      </aside>

      <dialog
        ref={dialogRef}
        className="pilot-dialog"
        id="pilot-dialog"
        aria-labelledby="dialog-title"
        aria-describedby="dialog-desc"
        onClose={handleClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog()
        }}
      >
        <div className="dialog__inner">
          <button className="dialog__close" type="button" aria-label="Close Pilot 10 invitation" onClick={closeDialog}>
            <CloseIcon size={20} />
          </button>
          <p className="eyebrow">
            <span className="eyebrow__rule" aria-hidden="true" />
            Pilot 10 invitation
          </p>
          <h2 id="dialog-title">Join 10 SMEs shaping Shadow AI Register.</h2>
          <p className="dialog__intro" id="dialog-desc">
            BridgePoint is inviting 10 UK and Ireland SMEs to join this pilot project by Gbemisola Akinosi,
            BridgePoint.
          </p>
          <dl className="dialog__facts">
            <div>
              <dt>For</dt>
              <dd>UK and Ireland SMEs, with accountants and MSPs welcome alongside</dd>
            </div>
            <div>
              <dt>Places</dt>
              <dd>10 SME places</dd>
            </div>
            <div>
              <dt>Stage</dt>
              <dd>Pilot project – not a live product</dd>
            </div>
          </dl>
          <p className="dialog__next">
            This project page does not collect contact details. If you would like to take part, mention Shadow AI
            Register to BridgePoint and ask about a Pilot 10 place.
          </p>
          <button className="btn btn--navy" type="button" onClick={closeDialog}>
            Back to the project page
          </button>
        </div>
      </dialog>
    </>
  )
}
