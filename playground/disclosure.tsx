import { useId, useState } from 'react'

export function DisclosureDemo() {
  const [open, setOpen] = useState(false)
  const contentId = useId()

  return (
    <article className="demo-card">
      <header>
        <div>
          <p className="panel-subtitle">Disclosure</p>
          <h2>Useful details stay hidden until they are needed.</h2>
        </div>
        <span className="badge">aria-expanded</span>
      </header>

      <div className="disclosure-shell">
        <div className="panel">
          <p className="demo-note">
            A disclosure is a good fit for extra context. The button tells assistive
            tech whether the content is open, and the region keeps the relationship clear.
          </p>

          <button
            type="button"
            className="trigger-button"
            aria-expanded={open}
            aria-controls={contentId}
            onClick={() => setOpen((value) => !value)}
          >
            <span>Show implementation notes</span>
            <span className="trigger-icon" aria-hidden="true">
              {open ? '−' : '+'}
            </span>
          </button>
        </div>

        <section
          id={contentId}
          role="region"
          aria-label="Implementation notes"
          hidden={!open}
          className="disclosure-panel"
        >
          <div className="disclosure-content">
            <p>
              This is intentionally simple: one button, one region, and no extra
              wrapper behavior that would get in the way of screen readers.
            </p>
            <ul className="panel-list">
              <li>The button is the only interactive control needed.</li>
              <li>Enter and Space work because it is a real button.</li>
              <li>The content stays out of the tab order when collapsed.</li>
            </ul>
          </div>
        </section>
      </div>
    </article>
  )
}
