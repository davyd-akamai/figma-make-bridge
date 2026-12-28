// url=https://www.figma.com/design/BP7Y1Gc9sz2HLrcXFHMFhg/Internal-ADS-library?node-id=68-3967
// source=components/icons/index.tsx
// component=ChevronDownIcon
import figma from 'figma'
const instance = figma.selectedInstance

// One Figma component set (`Type` = down/up/left/right, all 20px), four code icons. ChevronUp/Down are 16px by
// default in code, so every direction is emitted at size={20} to match Figma's 20px box.
const name = instance.getEnum('Type', {
  down: 'ChevronDownIcon',
  up: 'ChevronUpIcon',
  left: 'ChevronLeftIcon',
  right: 'ChevronRightIcon',
})

export default {
  example: figma.code`<${name} size={20} />`,
  imports: [`import { ${name} } from "figma-make-bridge"`],
  id: 'chevron-icon',
  metadata: {
    nestable: true,
  },
}
