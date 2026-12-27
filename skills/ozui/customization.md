# Theming and customization

The theme is `ozui.css` (see `paths.theme` in `ozui info`). Edit it in place.
`add theme --overwrite` resets it and loses those edits.

## Tokens

| Use as | Tokens |
| --- | --- |
| Page | `background`, `foreground` |
| Surfaces with text | `card`, `primary`, `secondary`, `muted`, `accent`, `destructive`, each with `-foreground` |
| Lines and focus | `border`, `input`, `ring` |
| Corners | `--radius`, which drives `rounded-sm`, `rounded-md`, `rounded-lg` |

To rebrand, change values under `:root` and `.dark`. Keep text readable on its surface
in both modes.

## Add a color

Add it in three places:

```css
@theme inline {
  --color-success: var(--success);
  --color-success-foreground: var(--success-foreground);
}

:root {
  --success: oklch(0.52 0.13 150);
  --success-foreground: oklch(0.99 0 0);
}

.dark {
  --success: oklch(0.76 0.14 150);
  --success-foreground: oklch(0.2 0.04 150);
}
```

## Add a variant

Edit the `cva` call in the installed component:

```ts
variant: {
  success: "bg-success text-success-foreground hover:bg-success/90",
}
```

The types update by themselves. The file is now locally changed, so merge future
registry updates by hand.
