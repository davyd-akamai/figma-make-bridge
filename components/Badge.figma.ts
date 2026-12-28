// url=https://www.figma.com/design/BP7Y1Gc9sz2HLrcXFHMFhg/Internal-ADS-library?node-id=76-4205
// source=components/Badge.tsx
// component=Badge
import figma from 'figma'
const instance = figma.selectedInstance

// Figma's own literal Type/Color names are the code values (lowercased); see Badge.tsx.
const type = instance.getEnum('Type', { Accent: 'accent', Subtle: 'subtle' })
const color = instance.getEnum('Color', {
  Amber: 'amber',
  Green: 'green',
  Neutral: 'neutral',
  Pink: 'pink',
  Purple: 'purple',
  Red: 'red',
  Ultramarine: 'ultramarine',
})
const label = instance.getString('Label')
// "Show icon" is the shared dot; the swappable "Icon" instance is not a code prop (always DotIcon), so it is omitted.
const showIcon = instance.getBoolean('Show icon')

export default {
  example: figma.code`
    <Badge
      type="${type}"
      color="${color}"
      ${showIcon ? 'icon' : ''}
      label="${label}"
    />
  `,
  imports: ['import { Badge } from "figma-make-bridge"'],
  id: 'badge',
  metadata: {
    nestable: true,
  },
}
