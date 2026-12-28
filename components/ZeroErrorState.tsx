// Figma: Zero error state, node 151:7910 —
// https://www.figma.com/design/BP7Y1Gc9sz2HLrcXFHMFhg/Internal-ADS-library?node-id=151-7910
// Illustrations (12): node 151:7787 —
// https://www.figma.com/design/BP7Y1Gc9sz2HLrcXFHMFhg/Internal-ADS-library?node-id=151-7787
// The Figma set has four types (Illustration/Text x with/without actions). Here that is derived
// from content instead of a `type` prop: `illustration` present or not, `actions` present or not.
// Layout per Figma: illustration variants pad 24/32/32 with a 4px illustration→text gap; text-only
// variants pad 32px vertically and 0 horizontally. Title + description sit 4px apart, 24px above
// the actions row (12px between buttons with an illustration, 8px without). Description is 260px
// wide next to an illustration so it wraps; text-only descriptions size to content.
// No background of its own (Figma's root has none): drop it in a Container, Table body, etc.
// The CDS Lit counterpart (cds-zero-error-state) informed the slot structure only.

import type { HTMLAttributes, ReactNode } from "react";
import {
  BucketIllustration,
  DocumentAddIllustration,
  DocumentErrorIllustration,
  EmptyCloudIllustration,
  ErrorCloudIllustration,
  NotificationsIllustration,
  SearchNarrowIllustration,
  SearchWideIllustration,
  TableAddIllustration,
  TableErrorIllustration,
  ZeroActivityNarrowIllustration,
  ZeroActivityWideIllustration,
  type IconProps,
} from "./icons";

export type ZeroErrorStateIllustrationName =
  | "emptyCloud"
  | "errorCloud"
  | "tableAdd"
  | "tableError"
  | "documentAdd"
  | "documentError"
  | "searchWide"
  | "searchNarrow"
  | "zeroActivityWide"
  | "zeroActivityNarrow"
  | "notifications"
  | "bucket";

export const ZERO_ERROR_STATE_ILLUSTRATIONS: Record<
  ZeroErrorStateIllustrationName,
  (props: IconProps) => ReactNode
> = {
  emptyCloud: EmptyCloudIllustration,
  errorCloud: ErrorCloudIllustration,
  tableAdd: TableAddIllustration,
  tableError: TableErrorIllustration,
  documentAdd: DocumentAddIllustration,
  documentError: DocumentErrorIllustration,
  searchWide: SearchWideIllustration,
  searchNarrow: SearchNarrowIllustration,
  zeroActivityWide: ZeroActivityWideIllustration,
  zeroActivityNarrow: ZeroActivityNarrowIllustration,
  notifications: NotificationsIllustration,
  bucket: BucketIllustration,
};

export interface ZeroErrorStateProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Built-in illustration name, or any node (e.g. your own SVG). `null`/`false` = text-only layout. Default `"emptyCloud"`. */
  illustration?: ZeroErrorStateIllustrationName | ReactNode;
  /** Short statement of what happened or what is missing. */
  title: ReactNode;
  /** What the user can do next. Links (`<a>`) inside it get the link colour. */
  description?: ReactNode;
  /** Buttons row, e.g. `<Button>`s. Large buttons are the default; pass `size="small"` for compact spots. */
  actions?: ReactNode;
}

export default function ZeroErrorState({
  illustration = "emptyCloud",
  title,
  description,
  actions,
  className,
  ...rest
}: ZeroErrorStateProps) {
  const hasIllustration = illustration !== null && illustration !== false && illustration !== undefined;
  const Illustration =
    typeof illustration === "string" ? ZERO_ERROR_STATE_ILLUSTRATIONS[illustration as ZeroErrorStateIllustrationName] : null;

  return (
    <div
      className={`box-border flex flex-col items-center text-center ${
        hasIllustration
          ? "gap-[var(--global-spacing-s4,4px)] pt-[var(--global-spacing-s24,24px)] px-[var(--global-spacing-s32,32px)] pb-[var(--global-spacing-s32,32px)]"
          : "py-[var(--global-spacing-s32,32px)]"
      } ${className ?? ""}`}
      {...rest}
    >
      {hasIllustration && (
        <div aria-hidden="true" className="flex shrink-0 items-center justify-center size-[80px]">
          {Illustration ? <Illustration size={80} /> : typeof illustration === "string" ? null : (illustration as ReactNode)}
        </div>
      )}
      <div className="flex flex-col items-center gap-[var(--global-spacing-s24,24px)] text-[color:var(--alias-content-text-primary-default,#343438)]">
        <div className="flex flex-col items-center gap-[var(--global-spacing-s4,4px)]">
          <p className="type-heading-s m-0">{title}</p>
          {description && (
            <div
              className={`type-body-regular m-0 [&_a]:text-[color:var(--alias-content-text-link-default,#0174BC)] ${
                hasIllustration ? "w-[260px]" : ""
              }`}
            >
              {description}
            </div>
          )}
        </div>
        {actions && (
          <div
            className={`flex items-start justify-center ${
              hasIllustration ? "gap-[var(--global-spacing-s12,12px)]" : "gap-[var(--global-spacing-s8,8px)]"
            }`}
          >
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}
