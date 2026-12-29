# Crazy Africa: design system plan

Concept pitch by KARMA Groups. Status: awaiting approval. Nothing has been built yet.

## Why we are making this

Crazy Africa is Maureen Eke's agency (confirmed by KARMA Groups, 29 December 2026). KARMA wants to win it as a client, so Maureen is the person this pitch must persuade. The pitch has to show, within a minute, that KARMA understood the brand and can make it look ready for corporate clients without losing its character.

**It works if** Maureen recognises her agency in it and asks what happens next.

**It fails if** it looks like a different brand, a generic agency template, or a claim that they already hired KARMA.

## The idea: loud mark, quiet room

The logo is already loud: bright yellow, thick hand lettering, a burst of energy. Everything around it should be calm. Generous space, one typeface, strict alignment and very little yellow. The logo supplies the crazy; the system supplies the confidence.

## Approaches considered

| Direction | What it looks like | Trade-off |
|---|---|---|
| **A. Loud mark, quiet room (chosen)** | Off-white and black pages, one strong hit of yellow, large plain headlines | Relies on precise layout, because there is little decoration to hide behind |
| B. Full volume | Yellow everywhere, hand lettering, stickers | Closest to TikTok, but hard to sell to corporate clients |
| C. Classic luxury | Muted gold, elegant serif, thin lines | Reads as premium, but fights the chunky logo and could belong to any brand |

A was chosen by the creative director (Claude), for the client's approval through KARMA.

## 1. Logo

Keep the design. Redraw it cleanly from the screenshot as a vector file, correcting only these things:

- The middle burst line hits the edge of the circle. Bring all three lines inside, with clear space around them.
- Even out the edges of the Africa shape inside the A so it survives at small sizes. Check the outline against a map, and include Madagascar where size allows.
- Centre the lettering visually within the circle.

| Version | Use |
|---|---|
| Badge (yellow circle, black lettering) | Main logo, social profiles |
| Lettering only, black or white | Website header, documents, partner logos |
| The A with Africa inside | Browser icon, watermark, anything under 48 px |
| The three burst lines | The one graphic accent (section 4) |

Rules: clear space equals the height of the "i" in Africa. Minimum badge size is 48 px on screen or 15 mm in print; below that, use the A. Never recolour, straighten, outline or add a shadow.

If the pitch succeeds, ask for the original logo file and replace the redraw.

## 2. Colour

The yellow was sampled from the screenshot.

| Name | Hex | Share | Use |
|---|---|---|---|
| Paper | `#FAF8F2` | about 65% | Main background |
| Ink | `#111111` | about 25% | Text, dark sections |
| Crazy Yellow | `#FEDC00` | about 10% | Logo, one key element per page or slide |
| Stone | `#5E5B54` | small | Captions, secondary text |
| White | `#FFFFFF` | small | Text on Ink, cards |

- Ink on yellow has a contrast of 13.9:1 and Stone on Paper 6.4:1, so both are easy to read.
- **Never put white or Paper text on yellow.** White on yellow is only 1.4:1.
- The earlier muted gold and terracotta are dropped. Gold weakens the logo's yellow, and terracotta is a stock "African" signal.

## 3. Type

One family: **Noto Sans**, free to use. Headlines are set heavy and slightly narrow (88 to 90% width) so they hold their own beside the logo.

| Role | Weight | Desktop / phone | Line height |
|---|---|---|---|
| Statement | 800 | 88 / 44 px | 0.98 |
| Heading | 700 | 48 / 32 px | 1.05 |
| Subheading | 600 | 24 / 20 px | 1.25 |
| Body | 400 | 18 / 17 px | 1.55 |
| Caption | 500 | 14 / 14 px | 1.4 |

Sentence case throughout. The hand lettering belongs to the logo only; never imitate it with a script font.

**Font test, done 29 December 2026:** Bricolage Grotesque, the first choice, failed. It has no Ṣ, Ɗ or Ƙ and misplaces the accent in "káàbọ̀". Of ten fonts tested, only Noto Sans covered every Yoruba, Igbo and Hausa letter tested plus the ₦ sign. An African communications brand cannot misprint African names.

## 4. Layout and graphics

- 12 columns on desktop, 4 on phones. Spacing in steps of 8 px. Left-aligned.
- Square corners on images, panels, fields and buttons. The circle is reserved for the badge.
- The burst lines mark the single most important word or moment, once per screen or slide.
- No tribal patterns, sunsets, safari imagery or map wallpaper. Africa appears inside the A, and that is enough.

## 5. Photography

Real people mid-conversation in real places: markets, offices, campuses, traffic. Natural light, true skin tones, close framing. No posed handshakes.

In the pitch, use licensed photos or clearly labelled placeholders. Use Maureen's name, but leave a labelled space for her portrait until she supplies or approves a photo.

## 6. Voice

Say it the way a sharp friend would: short, specific, warm and occasionally funny.

- Main line: **"Africa has a story. We know how to tell it."**
- Instead of "We offer strategic public relations services": "We help brands sound like they live here."
- Humour never punches down, and "crazy" describes the ideas, never people.

## 7. Maureen and the agency

- Crazy Africa leads; Maureen gives it a face. Her name is always set in the system font, never as a second logo.
- Standard credit: **"Maureen Eke, Founder"**. Confirm the exact title with her before anything is published.
- Her calm storytelling is the proof behind the main line, so the voice should sound like her: relaxed, specific, never salesy.
- She appears on the homepage (a short founder section), the pitch deck cover, the business card and one of the three social posts.
- Write no quotes for her and leave out follower figures, which are third-party estimates.

## 8. Movement and behaviour

- One easing for everything that enters or responds: `cubic-bezier(.23, 1, .32, 1)`.
- Speeds: press 160 ms, hover 200 ms, entrance 260 ms. A large photo may take 700 ms, once, on first load.
- The burst lines start at 90% size and invisible, then settle 40 ms apart when the logo first appears. They never bounce or loop.
- **Buttons:** one style on light and dark, Crazy Yellow with Ink text and square corners. The arrow moves 4 px on mouse hover and the button shrinks to 97% when pressed.
- **Keyboard focus:** a 2 px Ink outline, 3 px away from the control. Yellow on Ink sections. Never yellow on Paper, where it can't be seen.
- **Yellow:** one yellow moment per screen. Covers, social posts and Maureen's section may be fully yellow.
- **Reduced motion:** people who have it switched on see everything in place, with nothing sliding or pinned.

## What the pitch contains

1. **Logo files:** the versions above as SVG and PNG.
2. **Brand presentation:** a single web page, also exported as a PDF, that works well on a phone because it will probably be opened from WhatsApp. Order: the idea, logo before and after, colour, type, voice, applications, next step with KARMA.
3. **Four applications:** website homepage, pitch deck cover, a set of three social posts, business card.

Every application is a mockup. The full website, full deck, social calendar and KARMA's prices are not part of this stage.

## Ground rules

- Label the presentation "Concept by KARMA Groups. Not an official Crazy Africa publication."
- Keep it private and send it directly to them.
- Invent no clients, results, testimonials or awards.
- Name Maureen as founder, but never suggest she has endorsed or commissioned the concept.

## Build order

1. Redraw the logo, then compare it with the screenshot at full size and at 24, 48 and 200 px.
2. Test the font with the African-language samples.
3. Set the colours, type and spacing as reusable values.
4. Design the four applications.
5. Assemble the presentation and export the PDF.
6. Check on phone and desktop widths, check contrast, proofread, confirm the concept label is visible.

## Left to the builder

Exact headline wording outside the main line, crop choices, the business card's paper finish, and file naming.
