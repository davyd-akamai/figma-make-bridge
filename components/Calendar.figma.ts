// url=https://www.figma.com/design/BP7Y1Gc9sz2HLrcXFHMFhg/Internal-ADS-library?node-id=161-12843
// source=components/Calendar.tsx
// component=Calendar
import figma from 'figma'
const instance = figma.selectedInstance

// `Type` is the only property. Single day is the component default (selection="single", one month, day view);
// Days range / Month range / With presets are all range selections (`months` defaults to 2 for ranges).
const type = instance.getEnum('Type', {
  'Single day': 'single',
  'Days range': 'range',
  'Month range': 'month-range',
  'With presets': 'with-presets',
})
const isRange = type !== 'single'
const isMonthView = type === 'month-range'
const withPresets = type === 'with-presets'

// The time row and the Cancel/Apply footer are not a property: they exist only in the variant that has them,
// so they are detected from the layers (the time pickers sit directly in the calendar, the buttons too).
const timePicker = instance.findInstance('Time picker')
const showTime = !!timePicker && timePicker.type === 'INSTANCE'
const button = instance.findInstance('Button')
const showActions = !!button && button.type === 'INSTANCE'

// The time zone options, the preset list contents and the selected dates are sample data in Figma, not
// structure, so they are not emitted (`timeZones` is omitted: the Select's options are not in the design).
export default {
  example: figma.code`
    <Calendar
      ${isRange ? 'selection="range"' : ''}
      ${isMonthView ? 'view="month"' : ''}
      ${withPresets ? 'presets={DEFAULT_CALENDAR_PRESETS}' : ''}
      ${showTime ? 'showTime' : ''}
      ${showActions ? 'showActions' : ''}
    />
  `,
  imports: [
    withPresets
      ? 'import { Calendar, DEFAULT_CALENDAR_PRESETS } from "figma-make-bridge"'
      : 'import { Calendar } from "figma-make-bridge"',
  ],
  id: 'calendar',
  metadata: {
    nestable: true,
  },
}
