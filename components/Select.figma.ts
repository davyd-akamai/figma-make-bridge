// url=https://www.figma.com/design/BP7Y1Gc9sz2HLrcXFHMFhg/Internal-ADS-library?node-id=47-7683
// source=components/Select.tsx
// component=Select
import figma from 'figma'
const instance = figma.selectedInstance

const labelPosition = instance.getEnum('Label position', {
  'Without label': 'none',
  'Label left': 'left',
  'Label top': 'top',
})
// Hover/Focus/Default/Selected collapse onto native browser/CSS behavior; Disabled, Read only and Error are real
// props, and the "selected" states carry a chosen option.
const stateName = instance.getEnum('State', {
  Default: 'default',
  Hover: 'hover',
  Focus: 'focus',
  Selected: 'selected',
  Error: 'error',
  'Disabled (selected)': 'disabled-selected',
  'Disabled (placeholder)': 'disabled-placeholder',
  'Read only': 'readonly',
})
const disabled = stateName === 'disabled-selected' || stateName === 'disabled-placeholder'
const readOnly = stateName === 'readonly'
const isError = stateName === 'error'
const hasSelection = stateName === 'selected' || stateName === 'disabled-selected' || stateName === 'readonly'

const helperText = instance.getBoolean('Helper text [not coded]')
const infoIcon = instance.getBoolean('Info icon')

// The label is the text of the nested "core_label" instance; absent when Label position = Without label.
const labelHandle = labelPosition !== 'none' ? instance.findText('Label', { traverseInstances: true }) : null
const label = labelHandle && labelHandle.type === 'TEXT' ? labelHandle.textContent.trim() : undefined

// Code default placeholder is "Select"; emit one only when the design's text differs.
const placeholderHandle = instance.findText('Select')
const placeholderText = placeholderHandle && placeholderHandle.type === 'TEXT' ? placeholderHandle.textContent.trim() : undefined
const placeholder = placeholderText && placeholderText !== 'Select' ? placeholderText : undefined

// A selected option needs an options list: the design only shows the one chosen item, so a single option is emitted.
const selectedHandle = hasSelection ? instance.findText('Selected item') : null
const selectedLabel = selectedHandle && selectedHandle.type === 'TEXT' ? selectedHandle.textContent.trim() : undefined

const errorHandle = isError ? instance.findText('Warning text') : null
const errorText = errorHandle && errorHandle.type === 'TEXT' ? errorHandle.textContent.trim() : 'Warning text'

export default {
  example: figma.code`
    <Select
      ${label ? figma.code`label="${label}"` : ''}
      ${label && labelPosition === 'left' ? 'labelPosition="left"' : ''}
      ${label && infoIcon ? 'infoIcon infoText="Info text"' : ''}
      ${placeholder ? figma.code`placeholder="${placeholder}"` : ''}
      ${selectedLabel ? figma.code`options={[{ value: 'selected', label: '${selectedLabel}' }]} defaultValue="selected"` : ''}
      ${disabled ? 'disabled' : ''}
      ${readOnly ? 'readOnly' : ''}
      ${isError ? figma.code`errorText="${errorText}"` : helperText ? 'helperText="Hint text"' : ''}
    />
  `,
  imports: ['import { Select } from "figma-make-bridge"'],
  id: 'select',
  metadata: {
    nestable: true,
  },
}
