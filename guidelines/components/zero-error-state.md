# ZeroErrorState

Centered message with an optional illustration, a title, a description and an optional row of buttons. Use it when an area has nothing to show: an empty list, no search results, a load failure, or no access.

## When to use / when not to use

- Use inside the empty area itself (a `Container`, a table body, a page content slot). It has no background or border of its own.
- Use for the whole empty area. For a single missing cell value, use the `Table` "No data" cell text instead.
- For an inline message above or beside content, use `NotificationBanner` (components/notification-banner.md). For brief feedback after an action, use `Toast` (components/toast.md).
- Say what happened in `title`, what the user can do in `description`. Put the recovery action in `actions`.

## Import

```tsx
import {
  ZeroErrorState,
  ZERO_ERROR_STATE_ILLUSTRATIONS,
  type ZeroErrorStateProps,
  type ZeroErrorStateIllustrationName,
} from "figma-make-bridge";
```

## Props

| Prop | Type | Default | Allowed values |
|---|---|---|---|
| `illustration` | `ZeroErrorStateIllustrationName \| ReactNode` | `"emptyCloud"` | A built-in name (below), your own node, or `null` / `false` for the text-only layout |
| `title` | `ReactNode` | required | Bold 16px line |
| `description` | `ReactNode` | none | 14px text; `<a>` links inside it take the link color. Fixed 260px wide next to an illustration, content-sized without one |
| `actions` | `ReactNode` | none | Usually `Button`s. Large buttons by default; pass `size="small"` to a `Button` for compact spots |
| `className` | `string` | none | Appended to the default classes |

Standard `<div>` props pass through (except `title`, which is the prop above).

## Illustrations

`illustration` names, all 80x80 gradient artwork:

| Name | Use for |
|---|---|
| `emptyCloud` | Default. Nothing here yet |
| `errorCloud` | Something failed to load |
| `tableAdd` | Empty table, with a way to add rows |
| `tableError` | Table failed to load |
| `documentAdd` | No documents yet, with a way to add one |
| `documentError` | Document failed to load |
| `searchWide` | No results (page or table search) |
| `searchNarrow` | No results (list or document search) |
| `zeroActivityWide` | No activity (table-like content) |
| `zeroActivityNarrow` | No activity (document-like content) |
| `notifications` | No notifications |
| `bucket` | Empty bucket or storage |

The same artwork is exported as icon-pack components named `<Name>Illustration` (for example `EmptyCloudIllustration`, `TableErrorIllustration`) and takes `size` (default 80). They keep their own green-to-blue gradient; do not try to recolor them.

## Valid values

- Layout is derived from content: `illustration` set or not, `actions` set or not. There is no `type` prop.
- Invalid or non-existent: `type`, `variant`, `icon`, `image`, `message`, `buttons`, `size`, `background`.
- Do not draw your own illustration when one of the 12 fits. Pass your own node only when none does.

## Correct

```tsx
<ZeroErrorState
  illustration="errorCloud"
  title="Unable to load instances"
  description="Check your connection and try again."
  actions={
    <>
      <Button variant="secondary">Cancel</Button>
      <Button>Retry</Button>
    </>
  }
/>

<ZeroErrorState
  illustration={null}
  title="No results"
  description="Try a different search term or clear your filters."
/>
```

## Incorrect

```tsx
<ZeroErrorState type="Text with actions" title="No results" />
<ZeroErrorState illustration="search" title="No results" />
<ZeroErrorState title="No results" actions={[<Button key="a">Clear</Button>]} />
```

## Known footguns

- It has no background. On a grey page, wrap it in a `Container` or place it inside a surface; do not add a colored background to fake one.
- `illustration` is a name string or a node. An unknown name renders no illustration and no error: check names against the list above.
- `actions` is one node (a fragment of `Button`s), not an array.
- Keep `description` short. Next to an illustration it is a fixed 260px column and wraps.
- It stays decorative-illustration only: the artwork is `aria-hidden`. Put all meaning in `title` and `description`.
