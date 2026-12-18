# Free HTML product landing page template with scroll animations and no libraries

This product landing page template gives a hardware maker a free single-page HTML site, from the hero down to two priced finishes, a FAQ and a contact form. The sample product is a smart-home remote in soft tactile grey, drawn in HTML and CSS. CSS drives the scroll animation with no JavaScript libraries, in one file of roughly 30 KB gzipped. Claude Code, Cursor or Codex can use its AGENTS.md.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/product-landing-page-template/)** · **[Use this template](https://github.com/new?template_name=product-landing-page-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/product-landing-page-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/hushkey/)**

<a href="https://8bsite.github.io/product-landing-page-template/"><img src="previews/desktop.png" alt="Product website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/product-landing-page-template/"><img src="previews/phone.png" alt="Product website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/product-landing-page-template/"><img src="previews/scroll.gif" alt="Product website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/product-landing-page-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/product-landing-page-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/product-landing-page-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/product-landing-page-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Turn this template into the launch page for <my product, who buys it, price per finish, ship date or waitlist, specs, terms, contacts, order URL>. Replace first the product name, price, ship date, key labels, the four mode captions, the three chords and the finish names. Motion is CSS scroll-driven animation plus the inline motion kit: keep the gate script in the head, the section ids, the data-8b-section and data-8b-motion attributes, the classes AGENTS.md lists, each mode item's data-dir, and hero followed by states; add no animation library. Never invent specs, prices, dates, reviews or contacts; ask me.
```

Vibe coding a gadget launch page from this product launch website template, with Cursor, Codex or Claude Code begins when the maker writes a fact sheet: product name, price per finish, bundle price, ship date, battery life, compatibility, payment and returns terms, studio town and contacts. Every demo value in that list is invented, so tell the agent to ask you about each and never guess a spec. After that, rename the toggle keys, the four mode captions and the three chords after what your own product does. Do not touch the ids, the classes AGENTS.md lists or the gate script in the head, and give the footer wordmark's --len number its new character count.

No agent? Click **[Use this template](https://github.com/new?template_name=product-landing-page-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: top bar: wordmark, section links, Pre-order button; phone menu overlay.
- **First screen**: first screen: headline, two buttons, the eleven-key product panel drawn in HTML/CSS. Mouse-wheel scrolling is smoothed page-wide and section headings press into the surface as they arrive. On load the headline lines settle and the keys swell in, and pressed dents circle the pad's arrows and slide along the two-key switch while the hero is in view. Scrolling on sinks and shrinks the drawn panel while its keys press one by one.
- **Up is ready. Down is on.**: keyboard of seven toggle keys and an All off key (Up is ready / Down is on). Tied to scroll, the eight keys grow into place in a diagonal wave; a click toggles a key up or down, and All off lifts the rest.
- **One pad. Four moods of the house.**: sticky stage: D-pad drives four room photos (Morning, Desk, Evening, Away). Held in place while you scroll, the pad presses each direction in turn and each next room's photo wipes in from the same side.
- **Hold plus. The light arrives slowly.**: fader + plus key over one room photo (grey to colour on scroll). Tied to scroll, the room photo brightens from dark greyscale to full colour as the fader thumb travels to full and the plus key stays held down.
- **No screen to wake.**: short statement: no screen, no app. Each of the three big lines presses into the surface as it arrives, and the Off tick beside it draws down.
- **Press two at once. Get a third.**: two keys meet and their outlines melt into one (chords). Held in place while you scroll, the Lamp and Lock keys glide together while their outline, redrawn as you scroll, melts into one shape; then both press and Goodnight fades up.
- **Made to be found in the dark.**: three material cards with texture photos. The three photos rise out of their wells a beat apart, and the tick lines above them draw down.
- **Two finishes. The same eleven keys.**: two finishes (Chalk, Graphite) with pre-order buttons and a switch. Each finish panel tilts upright from a steep backward lean as it scrolls in; at the section's end a single key presses down.
- **Before you press order.**: questions and answers (native &lt;details&gt;). The graphite background floods out of that key in a widening circle, tied to scroll, and the questions rise in.
- **Ask someone who has pressed every key.**: email, phone and a contact form (placeholders).
- **Footer**: width-filling HUSHKEY wordmark, links, copyright and the Design: 8B credit. Tied to scroll, the width-filling wordmark presses in letter by letter, each letter brightening from muted grey as its shadow flips.

## Design

![#e4e5e8](https://img.shields.io/badge/-%23e4e5e8-e4e5e8?style=flat-square) page background, key faces  
![#232427](https://img.shields.io/badge/-%23232427-232427?style=flat-square) body text, shadows  
![#fbfbfc](https://img.shields.io/badge/-%23fbfbfc-fbfbfc?style=flat-square) highlights on keys and headings  
![#8d8e93](https://img.shields.io/badge/-%238d8e93-8d8e93?style=flat-square) hairline outlines and contour lines  
![#55565b](https://img.shields.io/badge/-%2355565b-55565b?style=flat-square) embossed headings  
![#b4b5b9](https://img.shields.io/badge/-%23b4b5b9-b4b5b9?style=flat-square) upper edge of the hero gradient  
![#2c2d31](https://img.shields.io/badge/-%232c2d31-2c2d31?style=flat-square) graphite FAQ, contact and footer bands  
![#a9abb0](https://img.shields.io/badge/-%23a9abb0-a9abb0?style=flat-square) muted text on graphite  
![#121315](https://img.shields.io/badge/-%23121315-121315?style=flat-square) deep shadows under graphite keys, buttons and headings

**Mozilla Headline**: headings: condensed, bold, very large, embossed. **Mozilla Text**: body and labels; small captions in spaced capitals (Google Fonts). Soft monochrome neumorphism: keys, buttons and photo frames rise from or press into one cool grey surface, and headings look stamped into it. The device is drawn in HTML and CSS from round keys and a rotated diamond, with SVG contour lines. Material photos are cut as a pill, a circle and a square.

## Questions

**What is a product landing page, and is this one built for hardware?**  
It is a page that presents one product and leads to one action, such as a pre-order or a waitlist sign-up. This one is built for a physical device: a hero, six sections that each show one idea, two priced finishes, six FAQ answers and a contact form, all on one long scrolling page, which makes it an [HTML one page template](https://8b.com/templates/one-page/) for a device launch.

**How to create a waitlist landing page from this template?**  
Point the Pre-order buttons at your sign-up form or waitlist service. The nav and hero buttons scroll to the finishes now, and the two finish buttons scroll to the contact form. Then replace the price and the ship date, and connect the contact form to Formspree or Netlify Forms, or remove it. The repository's nextjs folder ports it to React 19 as a [React landing page design for a gadget](https://8b.com/templates/react-landing-page/), with one component per section.

**Does the contact form send messages?**  
No. The form checks that the name, email and message are filled in and the email looks valid, then a thank-you line appears and no message goes anywhere. To receive enquiries, wire the form to Formspree or Netlify Forms; to drop it, take out the form and its checking script, and the email link stays. Also edit the promised reply within a working day, which is demo text.

## Is it the right base?

Pick this base when you sell a physical product and can explain it in a handful of ideas, each with its own section. This is the lean build: a buyer sees the same design and scrolling, yet no library animates anything and no script arrives from a CDN. A visit costs about 30 KB of gzipped code in one file; the GSAP edition asks 76 KB and four extra requests. For software, such as a SaaS product landing page, the [app](https://8b.com/templates/linea/) template is nearer. The weak spot is the hero: several animations press its round keys, so a speaker or lamp means redrawing it. There is no cart or checkout.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, email, phone, form) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/product-landing-page-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 144 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container queries, container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr, 115 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
