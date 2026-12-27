# Styling

## Theme tokens, not raw colors

Wrong: `bg-emerald-600 text-white`, `text-gray-500`
Right: `bg-primary text-primary-foreground`, `text-muted-foreground`

Each surface token has a matching `-foreground` token for text on it. The full list is
in [customization.md](../customization.md). A class for a token that isn't there, such
as `bg-popover`, produces no style and no error.

## Variants before classes

Wrong: `<Button className="border border-input bg-transparent">`
Right: `<Button variant="outline">`

## `className` is for layout

Wrong: `<Card className="bg-blue-100 text-blue-900">`
Right: `<Card className="mx-auto max-w-md">`

If a look repeats, add a variant to the component file instead of repeating classes.

## Spacing and size

Wrong: `space-y-4`, `w-9 h-9`
Right: `flex flex-col gap-4`, `size-9`

## Dark mode

Tokens switch by themselves when `<html>` has the `dark` class, so
`dark:bg-slate-900` is not needed.

## Conditional classes

Wrong:

```tsx
<div className={`rounded-md border p-3 ${active ? "bg-accent" : ""}`} />
```

Right:

```tsx
<div className={cn("rounded-md border p-3", active && "bg-accent")} />
```
