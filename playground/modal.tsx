import { createPortal } from 'react-dom'
import { useEffect, useId, useRef, useState, type RefObject } from 'react'

function getFocusableElements(container: HTMLElement) {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      [
        'button:not([disabled])',
        '[href]',
        'input:not([disabled])',
        'select:not([disabled])',
        'textarea:not([disabled])',
        '[tabindex]:not([tabindex="-1"])',
      ].join(','),
    ),
  ).filter((element) => !element.hasAttribute('hidden'))
}

export function ModalDemo() {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  return (
    <article className="demo-card">
      <header>
        <div>
          <p className="panel-subtitle">Modal dialog</p>
          <h2>Focus stays inside the dialog until it closes.</h2>
        </div>
        <span className="badge">role="dialog"</span>
      </header>

      <div className="demo-grid">
        <div className="panel">
          <p className="demo-note">
            This dialog uses a backdrop, Escape-to-close, focus trap, and focus
            restoration so keyboard users do not lose their place.
          </p>
          <div className="button-row">
            <button
              ref={triggerRef}
              className="button button-primary"
              type="button"
              onClick={() => setOpen(true)}
            >
              Open dialog
            </button>
          </div>
        </div>

        <div className="panel">
          <h3>Keyboard behavior</h3>
          <ul className="panel-list">
            <li>Tab and Shift+Tab cycle inside the modal.</li>
            <li>Escape closes the dialog.</li>
            <li>Focus returns to the opener after close.</li>
          </ul>
        </div>
      </div>

      {open ? (
        <AccessibleModal
          open={open}
          title="Review launch notes"
          description="This is a simple confirmation-style dialog with working focus management."
          onClose={() => setOpen(false)}
          restoreFocusRef={triggerRef}
        />
      ) : null}
    </article>
  )
}

type AccessibleModalProps = {
  open: boolean
  title: string
  description: string
  onClose: () => void
  restoreFocusRef: RefObject<HTMLElement | null>
}

function AccessibleModal({
  open,
  title,
  description,
  onClose,
  restoreFocusRef,
}: AccessibleModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const titleId = useId()
  const descriptionId = useId()

  useEffect(() => {
    if (!open) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusDialog = () => {
      const dialog = dialogRef.current
      const closeButton = closeButtonRef.current
      const focusables = dialog ? getFocusableElements(dialog) : []
      const target = closeButton ?? focusables[0] ?? dialog
      target?.focus()
    }

    focusDialog()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') {
        return
      }

      const dialog = dialogRef.current
      if (!dialog) {
        return
      }

      const focusables = getFocusableElements(dialog)
      if (!focusables.length) {
        event.preventDefault()
        dialog.focus()
        return
      }

      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement

      if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      restoreFocusRef.current?.focus()
    }
  }, [onClose, open, restoreFocusRef])

  return createPortal(
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div
        ref={dialogRef}
        className="modal-surface"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
      >
        <div className="modal-header">
          <div>
            <h3 id={titleId}>{title}</h3>
            <p id={descriptionId}>{description}</p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="close-button"
            onClick={onClose}
            aria-label="Close dialog"
          >
            ×
          </button>
        </div>

        <div className="modal-body">
          <p>
            The rest of the page is inert while this is open, so the dialog
            feels like a real modal instead of a floating panel.
          </p>
          <div className="modal-actions">
            <button type="button" className="button button-primary" onClick={onClose}>
              Confirm and close
            </button>
            <button type="button" className="button" onClick={onClose}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
