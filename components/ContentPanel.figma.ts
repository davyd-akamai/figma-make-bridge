// url=https://www.figma.com/design/BP7Y1Gc9sz2HLrcXFHMFhg/Internal-ADS-library?node-id=126-4081
// source=components/ContentPanel.tsx
// component=ContentPanel
import figma from 'figma'
const instance = figma.selectedInstance

const type = instance.getEnum('Type', { Default: 'default', Borderless: 'borderless' })
// Code default is expandable; only the non-default needs emitting.
const expandable = instance.getBoolean('Expandable')
// "Content box" is not a code prop (the body padding is built in). The header's download / actions icon
// instances are examples of header actions, which need handlers in code (`actions`), so they are not emitted.

// The title is the label inside the header's nested "core_label" instance.
const titleHandle = instance.findText('Label', { traverseInstances: true })
const title = titleHandle && titleHandle.type === 'TEXT' ? titleHandle.textContent.trim() : 'Title'

// "Slot" is a real SLOT property: whatever the designer placed in it becomes the children.
const content = instance.getSlot('Slot')

export default {
  example: figma.code`
    <ContentPanel
      title="${title}"
      ${type === 'borderless' ? 'type="borderless"' : ''}
      ${expandable ? '' : 'expandable={false}'}
    >
      ${content}
    </ContentPanel>
  `,
  imports: ['import { ContentPanel } from "figma-make-bridge"'],
  id: 'content-panel',
  metadata: {
    nestable: true,
  },
}
