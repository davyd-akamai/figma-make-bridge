// url=https://www.figma.com/design/BP7Y1Gc9sz2HLrcXFHMFhg/Internal-ADS-library?node-id=91-3834
// source=components/Search.tsx
// component=Search
import figma from 'figma'
const instance = figma.selectedInstance

// Hover/Focus/Default collapse onto native browser/CSS behavior; only Disabled, Error and the filled states are
// real props. "Focus (w/ options)" also shows a suggestions list, whose items are sample data (and the Dropdown
// has no mapping), so only the typed text is emitted for it.
const stateName = instance.getEnum('State', {
  Default: 'default',
  Hover: 'hover',
  Focus: 'focus',
  'Focus (w/ options)': 'focus-options',
  Filled: 'filled',
  Disabled: 'disabled',
  Error: 'error',
})
const disabled = stateName === 'disabled'
const isError = stateName === 'error'
const helperText = instance.getBoolean('Helper text')

const inputHandle = stateName === 'filled' || stateName === 'focus-options' ? instance.findText('Input text') : null
const defaultValue = inputHandle && inputHandle.type === 'TEXT' ? inputHandle.textContent.trim() : undefined

// The code default placeholder is "Search"; emit one only when the design's text differs.
const placeholderHandle = instance.findText('Placeholder')
const placeholderText = placeholderHandle && placeholderHandle.type === 'TEXT' ? placeholderHandle.textContent.trim() : undefined
const placeholder = placeholderText && placeholderText !== 'Search' ? placeholderText : undefined

const errorHandle = isError ? instance.findText('Warning text') : null
const errorText = errorHandle && errorHandle.type === 'TEXT' ? errorHandle.textContent.trim() : 'Warning text'

export default {
  example: figma.code`
    <Search
      ${placeholder ? figma.code`placeholder="${placeholder}"` : ''}
      ${defaultValue ? figma.code`defaultValue="${defaultValue}"` : ''}
      ${disabled ? 'disabled' : ''}
      ${isError ? figma.code`errorText="${errorText}"` : helperText ? 'helperText="Hint text"' : ''}
    />
  `,
  imports: ['import { Search } from "figma-make-bridge"'],
  id: 'search',
  metadata: {
    nestable: true,
  },
}
