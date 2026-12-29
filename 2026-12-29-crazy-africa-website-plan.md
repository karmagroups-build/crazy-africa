# Crazy Africa: landing page plan

Kind: service (an agency people hire). Status: awaiting approval.
Dealt parts: split hero, word-highlight, pinned-chapters, nav-split, footer-visit, close-photo, surface-pairs, arrow buttons. Colours and type are the approved design system, not a dealt palette.

## Design system review

The look holds up: one loud mark, clear contrast, one typeface that sets African names correctly. What it lacks is behaviour. It was written for a document, and a website has to respond to people.

| Before | After | Why |
| --- | --- | --- |
| Burst lines grow from `scale(0)` with an overshoot | Start at `scale(0.9)` and `opacity: 0`, 260 ms, strong ease-out, 40 ms apart | Things that appear from nothing look fake; the logo should feel confident, not bouncy |
| No motion rules beyond the logo | `--ease-out: cubic-bezier(.23,1,.32,1)`; 160 ms press, 200 ms hover, 260 ms entrance | Without shared values every page invents its own timing |
| Buttons have one static look | Hover (mouse only), press `scale(0.97)`, visible keyboard focus, sending and sent states | A button that doesn't answer feels broken |
| No focus style | 2 px Ink outline, 3 px offset; Yellow on dark sections | A yellow ring on Paper is only 1.3:1 and can't be seen |
| "Yellow once per page" is broken by our own closing slide, which has three yellow lines | One yellow moment per screen; covers and social posts are exempt | A long web page needs a rule it can actually keep |
| No button defined for dark sections | Yellow button with Ink text on both Paper and Ink | Prevents a third button style from creeping in |
| Square corners stated, nothing about controls | Photos, fields and buttons all square; the badge is the only circle | Makes the badge stand out more |
| Font embedded whole in the page | Compressed font file, trimmed to the letters needed, system font shown while loading | Visitors on mobile data shouldn't wait for text |

These go into the design system plan when the site is built.

## What the page is for

A brand manager or creator hears about Crazy Africa and wants to know three things: what do they do, what would working with them be like, and who is behind it. The main action is **"Tell us your story"**, which opens the enquiry form.

## The page, screen by screen

| # | Section | What it does | Picture |
|---|---|---|---|
| 1 | **Opening** | "Africa has a story. We know how to tell it." One line says it's a PR and storytelling agency, then the main button. | Everyday Lagos, full of life |
| 2 | **What we do** | Storytelling, content strategy and creator branding, each with what the client receives | One photo per service |
| 3 | **The belief** | "Nobody talks like a press release. So why should your brand?" Each word darkens as you scroll. | None; type only |
| 4 | **The client walkthrough** | The centrepiece, below | One photo per step |
| 5 | **Before and after** | One stiff company sentence beside the version people would repeat, marked as an example | None; type only |
| 6 | **Who we work with** | Growing brands, creators and public figures | Three photos |
| 7 | **Maureen** | Founder section with her name and approach | Portrait space until she supplies one |
| 8 | **Questions** | Cost, timing, who you deal with, what you need to bring | None |
| 9 | **Tell us your story** | Short form, then the closing photo and footer | One wide photo |

## The client walkthrough

The section holds still while four steps change as you scroll. It follows one imaginary client, a small drinks brand preparing a launch, and says so on the page.

1. **You tell us what's going on.** A short message or voice note is enough. *You get:* a reply from a person and a time to talk.
2. **We listen first.** We talk to you and to the people you want to reach. *You get:* a one-page summary of what they really think.
3. **You see the story before anyone else.** One main line, the angles and the plan. *You get:* something to approve, change or reject.
4. **It goes out, and you know what happened.** Posts, press and creators, then a plain report. *You get:* what worked, what didn't and what to do next.

On phones and for people with reduced motion switched on, the steps appear one after another with nothing held in place.

## Photographs

Licensed for reuse, from Wikimedia Commons and Openverse, with credits in one footer line.

- Real places and daily life in Nigeria. No safari, sunset or poverty imagery.
- No photo is presented as Maureen, her team or her clients.
- No other company's logo or sign readable in the frame.
- All are stand-ins, to be replaced by Crazy Africa's own pictures.

## Ground rules

- No invented clients, testimonials, results, prices or awards.
- The footer keeps "Concept by KARMA Groups".
- Contact details and the exact title are placeholders until Maureen supplies them.
- The form checks its fields but sends nothing, and says so, until there is an address to send to.

## How it is built

A single static page with plain HTML, CSS and a little JavaScript in `website/`. It opens by double-click, needs no monthly software, and can go on any host. Checked at 1440, 1024, 768, 390 and 320 px, by keyboard, and with reduced motion.
