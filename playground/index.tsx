import { DisclosureDemo } from './disclosure'
import { ModalDemo } from './modal'
import { TabsDemo } from './tabs'

export function AccessibilityPlayground() {
  return (
    <section className="playground" aria-label="Accessible components">
      <ModalDemo />
      <TabsDemo />
      <DisclosureDemo />
    </section>
  )
}
