// url=https://www.figma.com/design/BP7Y1Gc9sz2HLrcXFHMFhg/Internal-ADS-library?node-id=151-7787
// source=components/icons/index.tsx
// component=EmptyCloudIllustration
import figma from 'figma'
const instance = figma.selectedInstance

// One Figma component set, twelve exports: each `Type` variant is its own `*Illustration` component in the
// icon pack. (Figma spells the bucket variant "Backet"; the export is `BucketIllustration`.)
const name = instance.getEnum('Type', {
  'Empty state cloud': 'EmptyCloudIllustration',
  'Error state cloud': 'ErrorCloudIllustration',
  'Table add': 'TableAddIllustration',
  'Table error': 'TableErrorIllustration',
  'Document add': 'DocumentAddIllustration',
  'Document error': 'DocumentErrorIllustration',
  'Search wide': 'SearchWideIllustration',
  'Search narrow': 'SearchNarrowIllustration',
  'Zero activity wide': 'ZeroActivityWideIllustration',
  'Zero activity narrow': 'ZeroActivityNarrowIllustration',
  Notifications: 'NotificationsIllustration',
  Backet: 'BucketIllustration',
})

export default {
  example: figma.code`<${name} />`,
  imports: [`import { ${name} } from "figma-make-bridge"`],
  id: 'zero-error-illustration',
  metadata: {
    nestable: true,
  },
}
