// url=https://www.figma.com/design/BP7Y1Gc9sz2HLrcXFHMFhg/Internal-ADS-library?node-id=169-7039
// source=components/DatePicker.tsx
// component=DatePicker
import figma from 'figma'
const instance = figma.selectedInstance

// `Property 1` is the only property. Default, Hover and Focus are the same code: hover is `:hover`, focus is
// `:focus-visible` / the panel being open. Filled means a date is set, which the Figma swatch doesn't carry as text,
// so an example date is emitted; Disabled is the real `disabled` flag.
const state = instance.getEnum('Property 1', {
  Default: 'default',
  Hover: 'default',
  Focus: 'default',
  Filled: 'filled',
  Disabled: 'disabled',
})

export default {
  example: figma.code`
    <DatePicker
      ${state === 'filled' ? 'defaultValue="2026-12-12"' : ''}
      ${state === 'disabled' ? 'disabled' : ''}
    />
  `,
  imports: ['import { DatePicker } from "figma-make-bridge"'],
  id: 'date-picker',
  metadata: {
    nestable: true,
  },
}
