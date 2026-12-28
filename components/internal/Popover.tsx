// Shared floating-panel primitive, not part of the public package surface (not re-exported from
// index.ts) — used by every trigger-anchored popover in this repo: Select's own listbox,
// TabsHorizontal's tab-overflow menu, and Table's per-row action menu. Extracted so the same
// portal/positioning/outside-click/Escape logic isn't hand-rolled three times, and so every
// consumer gets the fix Table's own `RowActionMenu` had already found the hard way: an ancestor
// `overflow-hidden` (needed for e.g. a table's own rounded corners, or Select's bordered field)
// clips any `position: absolute` popover nested inside it, so this portals into `document.body`
// with `position: fixed`, computed from the anchor's own `getBoundingClientRect()` and recalculated
// on scroll/resize while open — TabsHorizontal's `OverflowMenu` and Select's first draft both used
// a plain `position: absolute` popover before this extraction, same starting point Table's own
// `RowActionMenu` took before its portal fix.

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";

export interface PopoverProps {
  open: boolean;
  onClose: () => void;
  /** Element the popover is positioned against and excluded from outside-click detection. */
  anchorRef: RefObject<HTMLElement | null>;
  /** "start" aligns the popover's left edge with the anchor's left edge (Select's listbox);
   * "end" aligns the popover's right edge with the anchor's right edge (TabsHorizontal/Table's
   * right-aligned menus); "center" centers the popover on the anchor (Calendar's month/year
   * pickers, whose arrow points at the label). Not clamped to the viewport. Default "start". */
  align?: "start" | "end" | "center";
  /** Match the popover's width to the anchor's width (Select's listbox only). */
  matchAnchorWidth?: boolean;
  /** "bottom" (default) opens below the anchor; "top" opens above it (Pagination's footer picker flips
   * up when there isn't room below). */
  placement?: "bottom" | "top";
  /** Measure the rendered panel and switch to the other side when it would leave the viewport: "end" <-> "start"
   * horizontally and "bottom" <-> "top" vertically (only when the other side has more room). DatePicker uses it;
   * the other consumers keep their fixed placement. Default false. */
  flip?: boolean;
  /** CSS length kept between the anchor and the panel, e.g. "var(--global-spacing-s4, 4px)". Default none. */
  gap?: string;
  role?: string;
  "aria-label"?: string;
  id?: string;
  className?: string;
  children: ReactNode;
}

export default function Popover({
  open,
  onClose,
  anchorRef,
  align = "start",
  matchAnchorWidth = false,
  placement = "bottom",
  flip = false,
  gap,
  role,
  "aria-label": ariaLabel,
  id,
  className,
  children,
}: PopoverProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  // Set by a mousedown anywhere inside this popover's React subtree. React portals bubble synthetic events to
  // their React parent, so this also covers a nested popover (Calendar's month/year picker inside DatePicker's
  // panel) whose DOM sits in <body>, outside `contentRef`, and would otherwise count as an outside click.
  const insideReactTree = useRef(false);
  const [style, setStyle] = useState<CSSProperties | null>(null);

  const updatePosition = useCallback(() => {
    const anchor = anchorRef.current;
    if (!anchor) return;
    const rect = anchor.getBoundingClientRect();
    let a = align;
    let pl = placement;
    // With `flip`, once the panel is measured its left edge is computed and clamped to the viewport, so a panel
    // that fits on neither side (a narrow screen) still stays on screen.
    let clampedLeft: number | undefined;
    let clampedTop: number | undefined;
    const content = contentRef.current;
    if (flip && content) {
      const w = content.offsetWidth;
      const h = content.offsetHeight;
      if (a === "end" && rect.right - w < 0 && window.innerWidth - rect.left > rect.right) a = "start";
      else if (a === "start" && rect.left + w > window.innerWidth && rect.right > window.innerWidth - rect.left) a = "end";
      const rawLeft = a === "end" ? rect.right - w : a === "center" ? rect.left + rect.width / 2 - w / 2 : rect.left;
      clampedLeft = Math.max(0, Math.min(rawLeft, window.innerWidth - w));
      const below = window.innerHeight - rect.bottom;
      if (pl === "bottom" && below < h && rect.top > below) pl = "top";
      else if (pl === "top" && rect.top < h && below > rect.top) pl = "bottom";
      // Fits neither above nor below (a tall panel on a short screen): pin it to the viewport instead, over the anchor.
      if ((pl === "bottom" ? below : rect.top) < h && h <= window.innerHeight) clampedTop = Math.max(0, window.innerHeight - h);
    }
    setStyle({
      position: "fixed",
      top: clampedTop ?? (pl === "bottom" ? rect.bottom : undefined),
      bottom: clampedTop === undefined && pl === "top" ? window.innerHeight - rect.top : undefined,
      left: clampedLeft ?? (a === "start" ? rect.left : a === "center" ? rect.left + rect.width / 2 : undefined),
      right: clampedLeft === undefined && a === "end" ? window.innerWidth - rect.right : undefined,
      transform: clampedLeft === undefined && a === "center" ? "translateX(-50%)" : undefined,
      width: matchAnchorWidth ? rect.width : undefined,
      marginTop: clampedTop === undefined && pl === "bottom" ? gap : undefined,
      marginBottom: clampedTop === undefined && pl === "top" ? gap : undefined,
      zIndex: 1000,
    });
  }, [anchorRef, align, placement, flip, gap, matchAnchorWidth]);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
    window.addEventListener("scroll", updatePosition, true);
    window.addEventListener("resize", updatePosition);
    return () => {
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [open, updatePosition]);

  // The panel only exists after the first position is set, so with `flip` measure it once it is mounted.
  const mounted = style !== null;
  useLayoutEffect(() => {
    if (open && flip && mounted) updatePosition();
  }, [open, flip, mounted, updatePosition]);

  useEffect(() => {
    if (!open) return;
    function onOutside(e: MouseEvent) {
      if (insideReactTree.current) {
        insideReactTree.current = false;
        return;
      }
      const target = e.target as Node;
      if (anchorRef.current?.contains(target)) return;
      if (contentRef.current?.contains(target)) return;
      onClose();
    }
    function onEscape(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open, onClose, anchorRef]);

  if (!open || !style) return null;

  return createPortal(
    <div ref={contentRef} onMouseDown={() => { insideReactTree.current = true; }} id={id} role={role} aria-label={ariaLabel} style={style} className={className}>
      {children}
    </div>,
    document.body,
  );
}
