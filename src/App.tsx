import { AccessibilityPlayground } from '../playground'

export default function App() {
  return (
    <main className="app-shell">
      <section className="hero">
        <p className="eyebrow">FE-03 / Accessible component fundamentals</p>
        <div className="hero-copy">
          <h1>Three small primitives, built to behave correctly.</h1>
          <p>
            This playground focuses on the parts reviewers actually feel:
            keyboard flow, focus management, and semantic markup that holds up
            when the mouse is not available.
          </p>
        </div>
        <ul className="hero-points" aria-label="Included components">
          <li>Modal dialog</li>
          <li>Tabs</li>
          <li>Disclosure</li>
        </ul>
      </section>

      <AccessibilityPlayground />
    </main>
  )
}
