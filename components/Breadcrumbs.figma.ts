// url=https://www.figma.com/design/BP7Y1Gc9sz2HLrcXFHMFhg/Internal-ADS-library?node-id=123-4284
// source=components/Breadcrumbs.tsx
// component=Breadcrumbs
import figma from 'figma'
const instance = figma.selectedInstance

// "Property 1" (1-5) is only the number of items shown, not a code prop: the items array is built from the
// breadcrumb text layers (the "/" separators and BETA badge text are skipped), in order, last item last.
// A BETA/NEW marker would be `badge: "beta"` on an item; it is not emitted because the badge cannot be tied to its item here.
const texts = instance.findLayers(
  (node) => node.type === 'TEXT' && node.name !== '/' && node.name !== 'BETA',
  { traverseInstances: true },
)
const labels = texts.filter((t) => t.type === 'TEXT').map((t) => t.textContent.trim())
const items = labels.map((label) => '{ label: ' + JSON.stringify(label) + ' }').join(', ')

export default {
  example: figma.code`<Breadcrumbs items={[${items}]} />`,
  imports: ['import { Breadcrumbs } from "figma-make-bridge"'],
  id: 'breadcrumbs',
  metadata: {
    nestable: true,
  },
}
