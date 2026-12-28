// url=https://www.figma.com/design/BP7Y1Gc9sz2HLrcXFHMFhg/Internal-ADS-library?node-id=151-7910
// source=components/ZeroErrorState.tsx
// component=ZeroErrorState
import figma from 'figma'
const instance = figma.selectedInstance

// `Type` (Illustration/Text x with/without actions) is not a code prop: the layout follows from whether
// `illustration` and `actions` are passed, so it is expressed through what the template emits.

// The nested "Zero error illustrations" instance only exists in the two Illustration types. It resolves through
// its own mapping (<EmptyCloudIllustration /> etc.), whatever variant the designer picked.
const illustrationHandle = instance.findInstance('Zero error illustrations')
let illustrationCode
if (illustrationHandle && illustrationHandle.type === 'INSTANCE') {
  illustrationCode = illustrationHandle.executeTemplate().example
}

// Title and description are unbound text layers whose names follow their sample text, so they are read in
// document order (title first, description second). Instances (the Buttons) are not searched into.
const texts = instance.findLayers((node) => node.type === 'TEXT')
const title = texts[0] && texts[0].type === 'TEXT' ? texts[0].textContent.trim() : 'Title'
const descriptionRaw = texts[1] && texts[1].type === 'TEXT' ? texts[1].textContent.trim() : undefined
// Figma's "control home page" link is part of the same layer; it is flattened to plain text here.
const description = descriptionRaw ? descriptionRaw.replace(/\s*\n\s*/g, ' ') : undefined

// Buttons are real `Button` instances (they resolve through Button's own mapping); up to three.
const buttons = instance.findLayers((node) => node.type === 'INSTANCE' && node.name === 'Button')
const button1 = buttons[0] && buttons[0].type === 'INSTANCE' ? buttons[0].executeTemplate().example : undefined
const button2 = buttons[1] && buttons[1].type === 'INSTANCE' ? buttons[1].executeTemplate().example : undefined
const button3 = buttons[2] && buttons[2].type === 'INSTANCE' ? buttons[2].executeTemplate().example : undefined

export default {
  example: figma.code`
    <ZeroErrorState
      ${illustrationCode ? figma.code`illustration={${illustrationCode}}` : 'illustration={null}'}
      title="${title}"
      ${description ? figma.code`description="${description}"` : ''}
      ${button3 ? figma.code`actions={<>${button1}${button2}${button3}</>}` : button2 ? figma.code`actions={<>${button1}${button2}</>}` : button1 ? figma.code`actions={${button1}}` : ''}
    />
  `,
  imports: ['import { ZeroErrorState } from "figma-make-bridge"'],
  id: 'zero-error-state',
  metadata: {
    nestable: true,
  },
}
