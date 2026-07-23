# Notes: what I built vs what shadcn gave me

For this exercise I built three components from scratch in React + TypeScript — a modal, tabs, and a disclosure — following the W3C ARIA Authoring Practices patterns. No component libraries. Then I installed shadcn/ui, added its Dialog and Tabs, and read through the generated source in `src/components/ui/` to see what I'd missed.

(shadcn init worked, but `npx shadcn add` crashed with an out-of-memory error, so I pulled the Dialog and Tabs files from the registry manually. They use `@radix-ui/react-dialog` and `@radix-ui/react-tabs` under the hood — same primitives shadcn normally wraps.)

---

## Modal — what shadcn handled that I didn't

My modal in `src/components/Modal.tsx` does the basics: `role="dialog"`, `aria-modal`, Escape to close, Tab trapping, focus moves in on open and returns to the trigger on close. Keyboard-only testing confirmed all of that works. But reading shadcn's dialog made a few gaps obvious.

**The focus trap is fragile.** I query focusable elements on every Tab press and wrap at the first/last one. That works for a static dialog, but if content inside changes while it's open — say a section expands or new fields load in — my list is stale until the next keypress. Radix's `FocusScope` watches the DOM and keeps the trap accurate as things change. I wouldn't have thought of that edge case until I saw it handled for me.

**It renders in the wrong place.** shadcn's dialog uses a portal (`DialogPrimitive.Portal`) so the overlay lands at the end of `document.body`. Mine renders wherever it sits in the React tree. That's fine until a parent has `overflow: hidden` or creates its own stacking context — then my modal can get clipped or sit behind something it shouldn't. Portals aren't just a nice-to-have; they're part of making modals reliable.

**Background handling is simpler than it should be.** I set `body.style.overflow = "hidden"` and slap `aria-hidden` on the body's direct children. Radix goes further with scroll-lock that accounts for scrollbar width (so the page doesn't jump) and handles nested dialogs without breaking. My version would get confused if two modals were ever open at once.

**Screen reader wiring is incomplete.** shadcn gives you a `DialogDescription` component that automatically sets `aria-describedby`. I only wired up `aria-labelledby` for the title. A sighted user sees the body text; a screen reader user might not get the full picture.

---

## Tabs — what shadcn handled that I didn't

My tabs in `src/components/Tabs.tsx` follow the APG pattern for horizontal tabs with automatic activation: correct roles, roving tabindex (only the active tab is in the Tab order), arrow keys switch tabs, Home/End jump to first/last. Keyboard testing checked out.

**Vertical tabs aren't supported.** I hardcoded ArrowLeft/ArrowRight. The APG spec says vertical tab lists need ArrowUp/ArrowDown and `aria-orientation="vertical"`. Radix takes an `orientation` prop and swaps the key bindings. I didn't build that because I was thinking about one layout, not the full pattern.

**No manual activation mode.** I went with automatic activation — arrow key immediately selects the tab. That's the APG default, but Radix also supports `activationMode="manual"` where arrows just move focus and you press Enter or Space to commit. That matters when switching tabs triggers something expensive, like a network request. I didn't even know that was a configurable thing until I read the Radix source.

**No way for a parent to control the active tab.** My active index lives entirely inside the component. Radix supports both uncontrolled (`defaultValue`) and controlled (`value` + `onValueChange`) modes, so you could drive tabs from a URL or external state. Mine would need a refactor for that.

---

## Disclosure

shadcn doesn't ship a standalone disclosure — the closest thing is Radix Collapsible or Accordion. My hand-built version in `src/components/Disclosure.tsx` covers the APG show/hide pattern: a button with `aria-expanded` and `aria-controls`, content hidden when collapsed. Space and Enter toggle it. For a single expand/collapse, that felt like enough without pulling in Accordion's multi-item state management.

---

## What I got right

Reading shadcn's source was reassuring in one way: the core ARIA roles and keyboard contracts I'd implemented matched what Radix does. Escape closes the modal, focus returns to the trigger, roving tabindex on tabs, `aria-selected` and `aria-controls` wired correctly, Home/End on tabs. The differences aren't in the pattern itself — they're in edge cases, configurability, and the kind of polish you only notice when something breaks in production.

---

## Keyboard test log

Tested everything mouse-free — Tab, Shift+Tab, Escape, arrow keys, Home, End:

| Component | What I checked | Result |
|---|---|---|
| Hand-built modal | Tab into dialog, cycle focus, Escape closes, focus returns to trigger | Works |
| shadcn dialog | Same flow + close button in trap, focus restores on close | Works |
| Hand-built tabs | Tab lands on active tab only, arrows switch, Home/End jump, Tab into panel | Works |
| shadcn tabs | Same behavior via Radix | Works |
| Disclosure | Tab to trigger, Space/Enter toggles, collapsed content skipped in Tab order | Works |

The hand-built versions pass the APG keyboard requirements. shadcn/Radix just handles the cases I didn't think to test for.
