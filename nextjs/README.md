# Hushkey: launch page for a tactile smart-home panel, in Next.js

A single-page pre-order site for a physical product, built with Next.js (App Router), TypeScript and React 19. There are no UI or animation libraries. It matches the pure HTML and CSS version of the template in looks and behaviour; the two were compared screenshot by screenshot at desktop and phone widths, and click by click for the menu, the keys and the form.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

The project is set to `output: 'export'` in `next.config.mjs`, so `npm run build` produces plain files in `out/` for any static host. For server features such as a form endpoint or API routes, remove that setting and deploy to Vercel or a Node host.

## Where things are

| Path | What |
|---|---|
| `app/layout.tsx` | Title, description, Open Graph tags, the motion switch |
| `app/page.tsx` | The sections in page order |
| `components/sections/` | One component per section (`Nav`, `Hero`, `States`, `Modes`, `Dimmer`, `Quiet`, `Chords`, `Material`, `Editions`, `Faq`, `Contact`, `Footer`) |
| `components/ui/` | Interactive parts: `StateKeys` (the toggle keys), `ContactForm`, `IdleSection` (marks the hero idle when off screen). The phone menu is state inside `components/sections/Nav.tsx` |
| `styles/tokens.css` | Colours, fonts and sizes: the place to start a restyle |
| `styles/sections/`, `styles/scenes/` | Layout and scroll animation per section |
| `lib/motion/` | The motion kit and the scene scripts |

Copy is plain JSX inside the section components. To remove a section, delete it from `app/page.tsx` and drop its link from the menu in `Nav.tsx`.

## Motion

Scroll animation uses CSS scroll-driven animations, so it runs in browsers that support them and when the visitor has not asked for reduced motion. Everywhere else the page shows its finished static layout. Mouse wheel scrolling is smoothed; touch scrolling stays native.

After load, the motion kit edits the DOM: it adds `is-in` to revealed elements, splits `data-8b-split` text into letters and numbers the children of `data-8b-items` groups. Do not render those elements from state that changes their text or class.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-surface`, `font-mozilla-headline`, `font-mozilla-text`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish

Swap the demo facts (price, shipping month, specs, place and hours), the contact details and the Open Graph image; `data-8b-placeholder` marks them. Connect the form in `components/ui/ContactForm.tsx`: it validates and shows a status line but sends nothing. AGENTS.md has the full list.

## License

MIT (see LICENSE). Photos: Unsplash License (see CREDITS.md). Fonts: Google Fonts (OFL). Design: [8B](https://8b.com/).
