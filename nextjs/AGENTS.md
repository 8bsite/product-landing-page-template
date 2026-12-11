# AGENTS.md: Hushkey product page (Next.js)

Next.js 16 App Router project in TypeScript with a static export (`npm run build` writes `out/`). `app/page.tsx` lists the sections; each lives in `components/sections/`. The CSS is in `styles/` and is imported by `app/globals.css` in a fixed order, which is the cascade, so keep it. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`. The CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (it sets `data-8b-live` on `<html>` before first paint, hence `suppressHydrationWarning`) and `components/Motion.tsx`, which starts `lib/motion/kit.js` and `lib/motion/scenes.js` once after hydration.
- The motion kit rewrites the DOM: `is-in` classes, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Never render those elements from state that changes their text or className.
- Selectors used by code:
  - menu: `.nav__open`, `.nav__close`, `#menu`, `data-open` on `#nav` (state in `components/sections/Nav.tsx`)
  - keys: `.m-key-2`, `data-all-off` (`components/ui/StateKeys.tsx`)
  - form: `.contact__form`, `.contact__status`, `data-sent`, `data-invalid` (`components/ui/ContactForm.tsx`)
  - hero idle: `data-idle` on `#hero` (`components/ui/IdleSection.tsx`)
  - scenes: `.hero__stage` `.states__slot`; `.dimmer__rig` `.dimmer__groove` `.dimmer__thumb`; `.chords__track` `.chords__art` `.chords__contour`; `.editions__key`
- `style={{ '--len': '7' }}` on the footer wordmark is its character count: `HUSHKEY` is 7.
- The panel, keys and switches are HTML and CSS with SVG outlines, not images. Restyle through `styles/tokens.css` and the `.m-key*` classes.
- Colours and fonts are variables in `styles/tokens.css`. Body text needs 4.5:1 contrast, and with reduced motion the page must still read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` items (email, phone, form) and the Open Graph image in `app/layout.tsx`: put the real value in and delete the attribute; with no value, delete the row.
- Pre-order buttons in the hero and nav point to `#editions`; the owner's checkout, waitlist or store URL goes there. The Pre-order Chalk and Graphite buttons in editions point to `#contact`; each needs its own checkout URL.
- The contact form (fields `name`, `email`, `topic`, `message`) sends nothing. In `submit()` post `new FormData(form)` to the owner's service (Formspree or similar), or delete the form.
- The name Hushkey in any letter case, the favicon `app/icon.svg`, the title and the description.
- The 8 Unsplash photos (modes 4, dimmer 1, material 3): `src`, `width` and `height` to the new ratio, `alt`, and CREDITS.md.

## Ask the owner for
All demo text; never invent it:
- Price €189 and the "any two panels for €340" bundle.
- "Ships in March" (hero note, FAQ).
- Payment and returns terms (editions, FAQ).
- Specs: about two years of battery, USB-C charging, the woven back, the cable, and how it mounts.
- Hub compatibility and offline behaviour (FAQ, hero note, contact topic).
- The reply time in the contact text and the form's `data-sent` message.
- "Rotterdam, open Thursdays by appointment" and the footer copyright.

## Known limits
- Without JavaScript the phone menu button does nothing; the links remain in the hero and footer.
- Mid-wipe frames in modes briefly show two half captions.
- The modes stage wipes exactly four rooms. The CSS has one rule per item (`#modes .modes__list > li:nth-of-type(2)` to `(4)`), so a fifth room needs its own rule and keyframes.
- Without scroll-driven animations or with reduced motion, modes becomes a grid and chords shows the two keys already joined.

## Check
`npm run build` passes; test at 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; no console errors or hydration warnings in `npm run dev`.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #e4e5e8, `primary` or `on-surface` #232427, `highlight` #fbfbfc, `tertiary` #8d8e93, `secondary` #55565b, `hero-edge` #b4b5b9, `graphite` #2c2d31, `graphite-muted` #a9abb0, `graphite-deep` #121315. Fonts: `font-mozilla-headline`, `font-mozilla-text`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Editions.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__dent`, `.m-btn__label`, `.m-btn-2__dent`, `.m-btn-2__label`);
  - text links: `.m-link`;
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
