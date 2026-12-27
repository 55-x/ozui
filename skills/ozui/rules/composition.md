# Composition

Import lines are left out. Use the prefixes from `ozui info`.

## Triggers use `render`

ozui dialogs are built on Base UI, which has no `asChild`.

Wrong:

```tsx
<DialogTrigger asChild>
  <Button>Edit</Button>
</DialogTrigger>
```

Right:

```tsx
<DialogTrigger render={<Button />}>Edit</DialogTrigger>
```

## Dialogs have a title, and one Close button

`DialogContent` renders its own Close button at the top right. A Cancel button in the
body is fine when the dialog has a form or a choice. There is no header or footer part,
so lay out actions with a `div`.

```tsx
<Dialog>
  <DialogTrigger render={<Button variant="destructive" />}>Delete</DialogTrigger>
  <DialogContent>
    <DialogTitle>Delete this project?</DialogTitle>
    <DialogDescription>You can't undo this.</DialogDescription>
    <div className="flex justify-end gap-2">
      <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
      <Button variant="destructive">Delete project</Button>
    </div>
  </DialogContent>
</Dialog>
```

`DialogClose` closes right away. To close only after an action succeeds, control the dialog
with `open` and `onOpenChange`.

## Cards use their parts

Wrong: everything inside `CardContent`, with a hand-styled heading.

Right:

```tsx
<Card>
  <CardHeader>
    <CardTitle>Billing</CardTitle>
    <CardDescription>Your plan renews monthly.</CardDescription>
  </CardHeader>
  <CardContent>
    <Badge variant="secondary">Free plan</Badge>
  </CardContent>
  <CardFooter>
    <Button>Upgrade</Button>
  </CardFooter>
</Card>
```

## Links that look like buttons

Wrong, a button can't be a link:

```tsx
<Button>
  <a href="/docs">Read the docs</a>
</Button>
```

Right:

```tsx
<a href="/docs" className={buttonVariants({ variant: "outline" })}>
  Read the docs
</a>
```

## Loading

```tsx
<Button disabled={pending}>{pending ? "Saving" : "Save changes"}</Button>
```

## Field errors

Use `Field`, `FieldLabel`, and `FieldDescription` for associated form labels, descriptions,
and validation messages.

```tsx
<div className="flex flex-col gap-2">
  <label htmlFor="email" className="text-sm font-medium">Email</label>
  <Input id="email" type="email" aria-invalid={Boolean(error)} aria-describedby="email-error" />
  <p id="email-error" className="text-sm text-destructive">{error}</p>
</div>
```
