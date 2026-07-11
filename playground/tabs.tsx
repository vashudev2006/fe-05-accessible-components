import { useRef, useState, type KeyboardEvent } from 'react'

type TabData = {
  label: string
  panelTitle: string
  panelCopy: string
  notes: string[]
}

const tabs: TabData[] = [
  {
    label: 'Overview',
    panelTitle: 'Why this pattern matters',
    panelCopy:
      'Tabs let related content share one space without making the page feel heavy.',
    notes: ['Only one tab is active at a time.', 'Roving tabindex keeps tab order tidy.'],
  },
  {
    label: 'Keyboard',
    panelTitle: 'Arrow-key navigation',
    panelCopy:
      'The active tab moves with the arrow keys, plus Home and End for quick jumps.',
    notes: [
      'Left and right arrows move between tabs.',
      'Home goes to the first tab and End goes to the last tab.',
    ],
  },
  {
    label: 'Structure',
    panelTitle: 'Semantic roles and relationships',
    panelCopy:
      'Each button points to a matching panel with ARIA attributes that describe the connection.',
    notes: ['role="tablist" groups the controls.', 'role="tabpanel" holds the content.'],
  },
]

export function TabsDemo() {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const lastIndex = tabs.length - 1

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      const nextIndex = index === lastIndex ? 0 : index + 1
      setActiveIndex(nextIndex)
      tabRefs.current[nextIndex]?.focus()
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault()
      const nextIndex = index === 0 ? lastIndex : index - 1
      setActiveIndex(nextIndex)
      tabRefs.current[nextIndex]?.focus()
    } else if (event.key === 'Home') {
      event.preventDefault()
      setActiveIndex(0)
      tabRefs.current[0]?.focus()
    } else if (event.key === 'End') {
      event.preventDefault()
      setActiveIndex(lastIndex)
      tabRefs.current[lastIndex]?.focus()
    }
  }

  const activeTab = tabs[activeIndex]

  return (
    <article className="demo-card">
      <header>
        <div>
          <p className="panel-subtitle">Tabs</p>
          <h2>Keyboard navigation stays predictable.</h2>
        </div>
        <span className="badge">roving tabindex</span>
      </header>

      <div className="tabs-shell">
        <div className="panel">
          <p className="demo-note">
            This tab set behaves like the ARIA pattern expects: one active tab,
            arrow-key movement, and a matching panel for the selected item.
          </p>

          <ul role="tablist" aria-label="Accessibility topics" className="tab-list">
            {tabs.map((tab, index) => {
              const selected = index === activeIndex

              return (
                <li key={tab.label}>
                  <button
                    ref={(node) => {
                      tabRefs.current[index] = node
                    }}
                    id={`tab-${index}`}
                    role="tab"
                    type="button"
                    className="tab-button"
                    aria-selected={selected}
                    aria-controls={`panel-${index}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveIndex(index)}
                    onKeyDown={(event) => handleKeyDown(event, index)}
                  >
                    {tab.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="tab-panels">
          {tabs.map((tab, index) => {
            const selected = index === activeIndex

            return (
              <section
                key={tab.label}
                id={`panel-${index}`}
                role="tabpanel"
                aria-labelledby={`tab-${index}`}
                hidden={!selected}
                tabIndex={0}
                className="tab-panel"
              >
                <p className="panel-subtitle">Selected tab: {activeTab.label}</p>
                <h3>{tab.panelTitle}</h3>
                <p>{tab.panelCopy}</p>
                <ul className="panel-list">
                  {tab.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </section>
            )
          })}
        </div>
      </div>
    </article>
  )
}
