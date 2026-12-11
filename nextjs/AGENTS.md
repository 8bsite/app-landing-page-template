# AGENTS.md: app landing page template (Next.js)

Landing page for a mobile app or SaaS (demo: a live-captioning app for phone calls). Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Interactive parts: the phone menu is state in `components/sections/Nav.tsx` (`.nav__bar`, `.nav__toggle`, `.menu`, `.menu__close`; it also sets `--page-nav-h`); the hero's `is-paused` class is state in `components/ui/HeroSection.tsx`; the form is `components/ui/ContactForm.tsx` (`.contact__status`, `data-msg-ok`, `data-msg-error`).
- Selectors the scene scripts use:
  - listen: `.listen__panel--voice` `.listen__panel--read` `.listen__track--voice` `.listen__track--read` `.listen__row` `.m-caption__text` `.listen__wave`
  - calls: `.calls__list`
  - tune: `.tune__stage` `.tune__slider` `.tune__thumb` `data-8b-section` `.calls__aside` `.calls__sticky` `.phone__screen`
  - rooms: `.rooms__track` `.rooms__place` `.rooms__talk`
  - setup: `.setup__steps`
- `style={{ '--len': N }}` = characters in that display line, spaces included: `Friday at ten` is 13, `works for me.` is 13, `Linea` is 5.
- The phone, the waveform, the settings controls and the step cards are HTML and CSS, not images: change their text in place and recolour them through the CSS variables.
- The contact form's thank-you and error texts are the constants at the top of `components/ui/ContactForm.tsx` (also written to `data-msg-ok` and `data-msg-error` on the form).
- The text-message link uses sms: (not tel:); replace the number in both the href and the visible text.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #1b1411 (espresso text and dark bands), `--color-2` #faf5f0 (warm paper background), `--color-3` #eee5dc (deeper paper bands and review cards), `--color-4` #33cc7a (green buttons, your captions, curved lines), `--color-5` #66574f (muted body text), `--color-6` #1f3954 (navy hero and calls band), `--color-7` #bacde0 (pale blue text on navy), `--color-8` #2e241f (dark brown fill behind the place photos, the closing photo and the Room mode pill), `--color-9` #b8aba3 (muted text on espresso); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form) in `app/layout.tsx` and the section components: real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- "Get Linea free" buttons in the nav (`Nav.tsx`), the phone menu and the hero: now `#start`; owner's target: your sign-up page or app store URL.
- "Download the app" in `Calls.tsx` and "Get the app" in `Footer.tsx`: now `#start`; owner's target: your App Store / Google Play or download URL.
- "Get Linea free" in `Start.tsx`: now `#hero` (back to the top); owner's target: your sign-up page or app store URL.
- "Book a captioned call" in `Contact.tsx`: now `#contact-form`; owner's target: your booking or calendar URL, or keep it pointing at the form.
- Privacy, Terms and Emergency calling in `Footer.tsx`: now `#hero`; owner's target: your own legal pages.
- The form in `components/ui/ContactForm.tsx` (fields `name`, `email`, `message`) sends nothing: post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()`, or delete the form.
- The name Linea (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (9, Unsplash: hero 1, in-person 5, testimonials 1, call-to-action 1, contact 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Rating and reviews: "4.8 from 9,400 reviews" (hero), eight five-star reviews with names Marguerite L., Tomás R., Daniel K., Hannah W., Evelyn C., Ruth A., Samuel O., Priya N. and their claims (voices).
- Endorsement: "Recommended by clinicians" and the expert Dr. Amara Osei, Audiologist, with her quote (voices).
- Pricing and eligibility: free for people with hearing loss, "Free if you qualify", confirm your hearing loss once, "covered by a public accessibility fund", no subscription, a free new number (hero, listen, faq, start, setup card "Free plan active").
- Setup time: "Ready in five minutes" (start) and "No installer visit and no special handset" (listen).
- Feature and accuracy claims: captions "within a beat", accurate for fast talkers and bad lines, corrections as each sentence completes, keep your existing number, typed replies read aloud, speaker names, pauses and laughter, Room mode labels each voice (calls, rooms, faq).
- Languages: "Forty-plus languages", "More than forty, including Spanish, French, Mandarin, Arabic and Hindi", automatic language switching (tune, faq).
- Compatibility: pairs with Bluetooth hearing aids, cochlear implant processors and headsets; spam and robocall screening; needs mobile data or Wi-Fi, transcripts readable offline (tune, faq).
- Privacy: transcripts stored on the phone, not on servers; audio processed only for the length of the call and never used for advertising; "Private on your phone" (hero, calls, faq).
- Support: answers by text, email or captioned video call "every day from 7 am to 11 pm Eastern", "we reply within a day" (contact, faq, the form's thank-you message).
- Contacts replaced with placeholders: help@linea.example and the text number (415) 000-0000 (contact, footer); the same number is the demo "Your number" in the phone (calls) and in step 2 (listen).
- Demo call on the phone: "Dr. Park's office", "Captioning live · 02:14", the Thursday/Friday-at-ten appointment, "Voice 2" (calls, tune sample and preview label "Size L · Weight 600 · Dark").
- Company and legal: "© 2026 Linea Inc.", "Made for people with hearing loss, by people who live with it." and the emergency-calling note (footer).

## Known limits
- The second hero caption chip shows only from 1440 px wide; below that there is no free area of the photo for it.
- On phones the docked phone in calls is compact (no controls row, small caption text); the same sentence is shown large in tune.
- The voice-to-text stage, the in-person track and the stacked steps move only in browsers with CSS scroll-driven animations and with motion allowed; in Firefox today, or with reduced motion, they show their finished plain layouts (joined panels with the captions on the reading side, a grid of the five places, a column of steps).
- Some counts are fixed in the CSS: three caption rows in voice-to-text, five features in calls (each with its own step on the phone), eight settings in tune and three step cards in setup. They are built for those counts: adding or removing items there needs CSS changes; the other lists number themselves.
- Without JavaScript the phone menu button cannot open the overlay; the links stay reachable in the footer.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Linea left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `primary` or `on-surface` #1b1411, `surface` #faf5f0, `surface-deep` #eee5dc, `tertiary` #33cc7a, `caption` #66574f, `secondary` #1f3954, `navy-text` #bacde0, `night` #2e241f, `muted-on-dark` #b8aba3. Fonts: `font-host-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Calls.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__label`, `.m-btn__wave`);
  - icon buttons: `.m-icon-btn`;
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
