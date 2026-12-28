// url=https://www.figma.com/design/BP7Y1Gc9sz2HLrcXFHMFhg/Internal-ADS-library?node-id=159-8721
// source=components/TimePicker.tsx
// component=TimePicker
import figma from 'figma'
const instance = figma.selectedInstance

// Hover/Focus/Default/Selected collapse onto native browser/CSS behavior (:hover, focus-within:, placeholder vs
// value) and `Boolean(errorText)` drives the red error state, so only Disabled, Read only and Error are real props.
const stateName = instance.getEnum('State', {
  Default: 'default',
  Hover: 'hover',
  Focus: 'focus',
  Selected: 'selected',
  Disabled: 'disabled',
  Error: 'error',
  'Read only': 'readonly',
})
const disabled = stateName === 'disabled'
const readOnly = stateName === 'readonly'
const isError = stateName === 'error'

// "Time Text" is the placeholder "hh:mm" in Default/Hover/Focus (the component's own default, so nothing is
// emitted) and the entered time in the other states. Figma shows 12h text ("08:15 AM"); the code value is
// always 24h "HH:mm", and a time without AM/PM is shown as `format="24h"`.
const timeHandle = instance.findText('Time Text')
const timeText = timeHandle && timeHandle.type === 'TEXT' ? timeHandle.textContent.trim() : ''
const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i.exec(timeText)
const hasValue = stateName !== 'default' && stateName !== 'hover' && stateName !== 'focus'
let defaultValue
let format
if (hasValue && match) {
  let hours = parseInt(match[1], 10)
  const meridiem = match[3] ? match[3].toUpperCase() : undefined
  if (meridiem === 'PM' && hours < 12) hours += 12
  if (meridiem === 'AM' && hours === 12) hours = 0
  defaultValue = (hours < 10 ? '0' : '') + hours + ':' + match[2]
  format = meridiem ? undefined : '24h'
}

const errorHandle = isError ? instance.findText('Warning Text') : null
const errorText = errorHandle && errorHandle.type === 'TEXT' ? errorHandle.textContent : 'Warning text'

export default {
  example: figma.code`
    <TimePicker
      ${defaultValue ? figma.code`defaultValue="${defaultValue}"` : ''}
      ${format ? figma.code`format="${format}"` : ''}
      ${disabled ? 'disabled' : ''}
      ${readOnly ? 'readOnly' : ''}
      ${isError ? figma.code`errorText="${errorText}"` : ''}
    />
  `,
  imports: ['import { TimePicker } from "figma-make-bridge"'],
  id: 'time-picker',
  metadata: {
    nestable: true,
  },
}
