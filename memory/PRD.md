# Swalpa Adjust Maadi — PRD

## Original problem statement
I want to build an interactive portfolio about me. It's an auto rickshaw ride through Bangalore, and every step is a chapter of my career.
The look should feel like Wispr Flow's website meets Bangalore:
- Cream background around hex #FEFFEE
- Near-black for the main road, with white text on it
- A lavender accent around #EAD7FB, with thick black borders and rounded corners
- A dark green accent around #1F4A40
- The font Figtree
- Clean, playful, with lots of space and simple, hand-drawn, light illustrations
It has to work well on mobile. Don't build the stops yet. Just set up the style and empty landing screen. Know that this is going to be a Wispr Flow cum Bangalore vibe.

User answers: Name "Swalpa Adjust Maadi". Intro "Squeeze in. It's a long ride from Benne Dosa to LA." Hop-in lever: tap auto-honks, meter starts at zero, then scrolling drives the auto forward. Inline SVG line art (black strokes, lavender/green accents): Vidhana Soudha skyline, rain trees, auto rickshaw hero, filter coffee tumbler and dhaba details.

## Architecture
Frontend only (React + Tailwind + framer-motion + lenis). Landing at /src/pages/Landing.jsx; components in /src/components/ride/. Web Audio honk in /src/lib/honk.js. No backend use yet.

## Implemented (2026-07, iteration 22)
- Added a bouncing arrow hint above the hop-in lever (Road.jsx): a small lavender circle badge with a downward ArrowDown icon, continuously bobbing, appears on page load and fades out (AnimatePresence) the moment the user pulls the lever (`hopped` becomes true). Self-tested via screenshots on desktop + mobile, confirmed visible pre-hop and gone post-hop.

## Implemented (2026-07, iteration 21)
- Rain/drizzle now starts after Pune ends, not during it (useTransform range shifted from [0.36,0.41,0.53,0.58] to [0.4,0.45,0.53,0.58] in Landing.jsx, clearing Pune's dwell window [0.355,0.39]).
- Uber's AutoCabin illustration shifted further left (pl-[7vw]→pl-[3vw], slightly smaller max-width) for more breathing room before the dictation card.
- CallSummary notetaker tabs reordered to "My Thoughts, Transcript, Summary" (Summary stays active/underlined, now last); Wispr icon recolored to pure black+white (was moss-green on lavender tile, now black icon on a white tile).
- Removed the "End of the ride · UCLA, Los Angeles" eyebrow line above the EndOfRoad closing headline.
- Hero subheading simplified to "I'm Aish. This ride is why I'd be a good fit for Wispr's growth team." (removed the "Ops taught me to fix things. Building taught me to ship them." middle sentence).
- Self-tested via direct screenshots across the full ride sequence (Pune/rain timing, Uber cabin spacing, notetaker tabs+icon, closing headline, hero) — all confirmed working, no regressions observed.

## Implemented (2026-07, iteration 20)
- Pune detour slowed down for readability: entry timeline now 900ms (line draws) → 3300ms (crossfade to Shaniwar Wada, giving ~1s to read the "Quick detour" text) → 4900ms (dictation appears, giving ~1s to view the Shaniwar Wada scene).
- NEW post-ride section (`CallSummary.jsx`): a normal (non-scroll-jacked) section inserted after the ride ends and before the closing section. Shows a laptop illustration — first a ~2s video-call wrap-up (Aish avatar tile + Wispr icon tile, "Call ended" label), then crossfades into a Wispr-Flow-notetaker-style summary ("My thoughts/Summary/Transcript" tabs, "1 MIN READ" chip, serif title "Why Aish wants to work at Wispr") that builds 3 sections one at a time with a skeleton "generating" placeholder before each (Why Wispr — 3 bullets, Why $3,000 — 2 bullets, Next steps — 1 action row). Every "Aish" mention is bold+orange (new `rust: #D9541F` tailwind color), "(Wispr Team)" is bold+violet. A "Next" button lights up once generation finishes and smooth-scrolls to the closing section.
- EndOfRoad (closing section): removed the "What I'd do with $3,000" text box (that content now lives in CallSummary's "Why $3,000" section); the 3 CTA buttons now span the full card width (row on desktop, stacked on mobile) instead of sitting in a narrower column.
- Verified via testing_agent (iteration_11, 100% pass, zero bugs, zero console errors) — full hop-in→ctr→hsr→pune→uber→blr→ucla→CallSummary→EndOfRoad ride confirmed end-to-end on desktop + mobile.

## Implemented (2026-07, iteration 19)
- Hero H1 changed from "Meter's Running." to "Swalpa Adjust Maadi, Wispr." (two-line reveal, "Wispr." in moss with underline).
- Closing h2 simplified to 2 lines only: "Adjusted yet?" (moss) + "There's room for one more on your growth team." (lavender highlight) — removed the old 3-line "Meter's Stopped / Swalpa adjust Maadi Wispr / Make room..." copy.
- Destination pause (time shown before dictation/avatar appear at a stop) reduced from 2.5s to 1.5s.
- Fixed Pune detour map "jump": IndiaMap now sits in a permanent fixed-width left column from the very first frame; the "Quick detour / Bengaluru → Pune" text column on the right no longer causes the map to re-center/shift when it fades in.
- Uber stop's cleanup button relabeled "Clean up" (Wand2 icon, removed "agentically" wording); clicking it now shows a lavender swoosh light-streak animation sweeping across the card during the raw→clean email transformation instead of just a text status change.
- Verified via testing_agent (iteration_10, 100% pass, zero bugs) — full hop-in→ctr→hsr→pune→uber→blr→ucla→EndOfRoad ride confirmed end-to-end on desktop + mobile, zero console errors.

## Implemented (2026-07, iteration 18)
- Fixed layout crowding caused by the new progress bar: FlowButton idle state changed from a thick 28px pill to a thin 3px line; FlowButton pushed down (top-[82px]→122px mobile, 96px→138px desktop) for a clear gap below the nav's progress bar; dictation bubble + standing avatar shifted further down (mobile pt-[140px]→184px, desktop added md:pt-16 shift, StandingAvatar matching md:pt-16) so there's breathing room between the flow button and the avatar/dictation scene; inner scrollable max-height tightened 70svh→64svh to keep the Next-button-never-clipped guarantee with the larger offsets. Verified via testing_agent (iteration_8, 100% pass, zero bugs) across desktop/mobile/small-mobile — confirmed gaps, thin idle line, and no Next-button clipping regression.

## Implemented (2026-07, iteration 17)
- Fixed mobile dictation-bubble layout bug: on narrow phones the bubble sat far from the avatar with too much dead space, and long texts (hsr/ucla, 3 paragraphs) overflowed below the viewport entirely hiding the "Next" button — unreachable since page-scroll is intentionally locked while a stop is active. Narrowed the mobile left offset (pl-[42vw]→pl-[36vw], pr-3→pr-2, pt-[158px]→pt-[140px]) to widen the bubble and tightened mobile font/padding/line-gaps; made the inner content wrapper `flex flex-col max-h-[70svh]` with `dictation-text` as `flex-1 overflow-y-auto` as a safety net so Next always stays on-screen even for the longest text (scrolls inside the card itself instead of the page). All `md:`/desktop classes left untouched.
- Added a "dotted route-style" scroll progress indicator inside the Nav header, below the existing ETA bar (RouteProgress/RouteDot in Nav.jsx): a dotted track + moss fill bar + 6 dots (one per STOP, positioned at each stop's `at` value) that grow/fill in as the ride passes them, plus a lavender marker sliding across in sync with scroll (framer-motion useTransform off the same `progress` scrollYProgress value already driving the ETA bar).
- Verified via testing_agent (iteration_7, 100% pass, zero bugs) across mobile (390x844), tablet (768x1024) and desktop (1920x1080) — Next button confirmed never clipped at any of the 6 stops, progress dots/marker track scroll correctly, no regressions in hop-in, Pune detour, or EndOfRoad.

## Implemented (2026-10-31, iteration 16)
- Fixed the floating Wispr "flow-dictation-button" for real this time: it's now ALWAYS visible once the ride starts (no longer hidden while a stop's dictation-bubble is open) — while actively listening/typing it shows a horizontal black pill with X/animated waveform/check (waveform bars now clearly animate height to feel "agentic"/actually-recording); while idle (driving between stops, or paused before/after typing) it collapses to a plain static dark-gray horizontal bar with no icons at all, matching the two reference images the user supplied. Bumped mobile dictation-bubble top clearance (130px→158px) so the always-visible pill never visually collides with the big bubble. Verified by testing_agent across mobile/1280/1920 — zero overlap, bars genuinely animating, idle state confirmed plain.

## Implemented (2026-10-31, iteration 15)
- Fixed real, accurate India map outline in PuneDetour.jsx: traced directly from a user-supplied reference map image via OpenCV contour extraction + polygon simplification (not hand-guessed), now clearly recognizable (J&K zigzag top, NE "chicken neck" appendage, Gujarat/Kutch peninsula, tapering Kanyakumari tip); Bengaluru/Pune pins repositioned to real relative geography, and the "Pune" text label moved to sit clearly inside the landmass next to its pin (was rendering outside the outline).
- Redesigned the Shaniwar Wada illustration into a recognizable gate-fort silhouette (twin rounded bastion towers, central dark arched doorway, projecting cream upper pavilion with crenellations) using only Wispr palette colors (cream/moss/ink).
- FlowButton (floating Wispr pill) corrected to always be a horizontal black pill (idle and listening) — an earlier version incorrectly made the idle state a vertical white pill; also now hidden entirely whenever any stop's dictation-bubble is open (prevents it visually colliding with the big bubble).
- Fixed a real cross-viewport layout bug: the dictation-bubble was overlapping the standing-avatar at "md" tablet/small-laptop widths (~768-1300px) because padding reset to 0 at the md breakpoint while the bubble had a fixed 540px width. Replaced with a single consistent `calc()`-based left-padding formula at every breakpoint and a responsive `max-w-[540px]` bubble width — verified by testing_agent with a positive 22-51px gap at 390/1024/1280/1440/1920px widths.
- BLR/airport stop now opens with an incoming WhatsApp-style message ("Wait, you actually quit Uber??") before Aish's dictated reply (2 paragraphs); UCLA stop's app pill changed to "Slack" with a 3-paragraph pitch ending "Who's building with me?"
- EndOfRoad closing section restructured per user feedback: removed the decorative tree illustration entirely; heading broken into 3 clearly spaced lines ("Meter's Stopped." / "Swalpa adjust Maadi, Wispr." / "Make room for one more on the growth team."); buttons + "$3,000" budget text now live inside ONE unified bordered card (not two separate floating elements); added a third CTA button "See the full map" linking to the user's Lovable portfolio (aishwaryas-portfolio.lovable.app).
- Caught and fixed a self-introduced regression (missing `import { motion } from "framer-motion"` in EndOfRoad.jsx that crashed the whole app) before it reached the user, confirmed via testing_agent (zero console errors across all viewports).
- Verified end-to-end via testing_agent (100% pass across iteration_4 and iteration_5 reports).

## Implemented (2026-10-30, iteration 14)
- Fixed 3 Pune-detour bugs reported after iteration 13: (1) redrew the India map SVG with a proper recognizable country silhouette (triangular landmass tapering to a southern point, NE "chicken neck" wing, west-side Gujarat/Kutch peninsula bump) replacing the earlier blob-like shape; (2) fixed a sequencing bug where the avatar+dictation-bubble appeared at the same instant as the map/line-draw animation, completely covering the Shaniwar Wada scene — now gated behind a `puneReady` state in Landing.jsx that only flips true via PuneDetour's `onReady` callback once the full entry sequence (map alone → dotted line Bengaluru→Pune with tag → crossfade into the Shaniwar Wada scene → settle/hold ~1s) has genuinely finished (~3.9s); (3) the auto-rickshaw now switches to "Uber Auto" livery immediately after the Pune detour ends (`progress >= pune.dwell[1]` i.e. ~0.39) instead of waiting until progress 0.49, so "Pune back to Bangalore, then Uber auto" reads correctly. Verified end-to-end via testing_agent (100% pass, zero console errors) — timeline, map shape, and Uber-livery timing all confirmed.

## Implemented (2026-10-30, iteration 13)
- NEW stop "Pune" inserted between HSR and Uber: a full-screen "map detour" cutscene (PuneDetour.jsx) plays instead of the normal road backdrop — hand-drawn India outline with glowing Bangalore pin, animated dotted line to Pune with a "Quick detour: a consulting stint" tag, crossfading into a Shaniwar-Wada-gate scene + green "पुणे/Pune" sign; reverses symmetrically (avatar/bubble hide immediately, map un-draws over ~2.3s) when Next is clicked, before the ride continues to Uber. World position freezes at 400vw (same as HSR) throughout so the physical road never visibly moves during the detour. New avatar pose generated (image-edit of the CTR pose, same bitmoji style, holding a plate of misal pav) and split into body/head/front layers via the existing avatar_split.py pipeline (/public/avatar/pune*.png).
- Dictation bubbles now render multi-paragraph text (array of paragraph strings per stop in route.js, grouped into separate <p> tags) — CTR (2 paras), HSR (3 paras) and Pune (2 paras) now read as distinct thoughts instead of one block.
- Added a "Skip ahead" button inside the dictation bubble that instantly completes the typewriter animation, visible only while typing is in progress.
- Roadside stop-sign numbering renumbered to skip Pune cleanly (Stop 01 ctr, 02 hsr, 03 uber, 04 blr, UCLA uses the Bruin badge) — no gaps; Pune has no roadside landmark/sign since it's an off-road cutscene.
- Nav ETA bar now shows "Pune"/"Quick detour" while approaching and "Quick detour Pune" once arrived.
- Floating Wispr "flow-dictation-button" now only appears after the hero headline fully fades (progress > 7%) and disappears again for good once the UCLA stop's Next is clicked (stays hidden through the closing section).
- Painted road directional text (e.g. "HSR Layout → Sarjapur Road") now has a multi-directional dark text-shadow outline + explicit z-index above traffic, so it stays legible even where buses/cars visually overlap it.
- Verified end-to-end via testing_agent (100% pass, zero console errors) across the full 6-stop ride incl. the new Pune detour, paragraph rendering, skip button, and renumbering.

## Implemented (2026-10-30, iteration 12)
- Iteration 12: hero "Meter's Running." merged onto one line (subheading now sits right below, tighter); dictation typing sped up (~55-165ms/word vs ~150-320ms) and the typing tick sound removed entirely; auto-rickshaw vehicle enlarged (~307px wide @1920, up from ~230px cap); Road.jsx painted road text now shows directional "X → Y" signage between every stop (Indiranagar→Malleshwaram, Malleshwaram→HSR Layout, HSR Layout→Sarjapur Road, Sarjapur Road→Kempegowda Airport, plus existing BLR→LAX/Welcome to LA) replacing the old unused "off" field (removed from route.js); CTR and HSR dictation text rewritten to real career content (CTR: ops/growth analogy over dosa; HSR: data-analyst-intern SQL/Python automation + 2.6x call conversion story); EndOfRoad closing section fully restructured into a single 100svh viewport — heading, then Book-ride/LinkedIn buttons side-by-side with the "$3,000" budget box (not stacked below), footer directly after; removed the horizontally-scrolling editorial marquee banner entirely. Verified end-to-end via testing_agent (100% pass, zero console errors, full 5-stop ride traversal).

## Implemented (2026-10-29)
- Iteration 11: removed Wispr start/end sounds + "Okay, off to…" line; hero "Meter's Running" + Aish intro; closing "Meter's Stopped…" headline, stacked Book/LinkedIn buttons, "What I'd do with $3,000" card; world stretched (stops W 220/400/600/800/1100) with Bangalore name-board places (Pizza 4 Piece, Carbon Park, UB City, Bull Temple, Brahma Brews, Big Brewski, Phoenix Mall of Asia) + small shops/trees/lights; auto redrawn as real Bangalore 3-wheeler (BangaloreAuto.jsx, #2E8B3E/#F5C518/#1A1A1A), smaller than cars, "Uber Auto" sign from Uber stop; fixed horizontal-scroll shift (overflow-x: clip)
- Iteration 10: user's Wispr Start/End recordings (/public/sounds, mp3 converted from m4a) play on dictation start/end; Flow button redesigned (grey X circle, dotted waveform, white check circle)
- Iteration 9: avatar split into body/head/front layers (/app/scripts/avatar_split.py) so only head + hair bobble at the neck, blink + mouth; boarding pass KIA - LAX; stronger Flow start/end chimes + soft per-word typing tick; bubble left rail removed; stop "hero" mode (blurred white backdrop, avatar left-middle, bubble centered); sunrise removed; fixed post-Next scroll jump
- Iteration 8: hardened stop lock (rAF check every frame, blocks wheel/touch/keys while paused, html clip) so fast flings/touch can't skip stops
- Iteration 7: mellow rain + distant horns ambience on Sarjapur stretch (WebAudio, auto); auto stops itself at each stop and scroll locks (can't skip); full-body standing avatar per stop (/public/avatar/*.png) with head wobble + mouth while dictating; Wispr-Flow-style dictation button (top), black dictation bubble (avatar rail, lavender app pill, progress ring, word-by-word transcript, Next) with start/end chimes; "Okay, off to …" line after Next. Dictation texts are editable placeholders in /src/data/route.js
- Iteration 6: UCLA sign replaced by Bruin bear badge + "UCLA" (no Kannada); auto vanishes on arrival at Kempegowda; potholes + denser traffic on Sarjapur Road; Subko spelling
- Iteration 5: full 5-stop route (CTR Malleshwaram, HSR Layout/Sabco, Uber Sarjapur Rd with traffic + 4pm drizzle, Kempegowda Airport drop-off at dusk/night, flight to UCLA at sunrise); landmark line art + green Kannada/English road signs; world pauses at each stop; ETA line driven by route data (/src/data/route.js); closing section with Wispr Flow message, lavender "Book this ride" mailto + LinkedIn
- Iteration 4: nav now logo + Google-Maps-style ETA line (CTR Malleshwaram → Uber Sarjapur → Kempegowda Airport → LAX → Arrived) + sound; fare meter, hire pill, honk button and all speech bubbles removed (avatar still waves at stops); avatar v3 (gold specs, pink cheeks, brown hair highlights); plate KA01 AISH; palms replaced with rain trees + gulmohars; Namma Darshini
- Iteration 3: lighter-skin avatar, avatar waves + bounces at each stop (with driver bubble), night ride (dusk sky, stars, moon, glowing streetlights from ~60% of ride)
- Iteration 2: removed "interactive portfolio" pill and nav wordmark, headline raised with intro right below, "Aishwarya for hire" meter flag, bitmoji-style avatar (generated from user photo, /public/aishwarya-avatar.png) seated in the auto, driver speech bubbles per phase (start, stops 01-03, LA)
- Style system: cream/ink/road/lavender/moss tokens, Figtree, 3px borders, grain overlay, SVG favicon/logo mark
- Landing: masked line reveal headline, coffee tumbler with steam, parallax skyline (far/mid/near layers), dhaba, rain trees
- Hop-in lever (tap or drag) → honk + "For hire" flag flips to running fare meter (₹0, ₹15/km, 14,000 km total)
- Scroll locked until hop-in; then 600vh scroll drives the auto (wheels spin, exhaust, world moves, painted road text, placeholder stop signs, LA at the end)
- End section: slow marquee, "stops being paved", back-to-stand button, footer; sound toggle + honk button

## Backlog
- P1: Real career-content dictation text still pending for "uber" (Sarjapur) stop (currently placeholder/travel-flavor text; ctr, hsr, pune, blr, ucla now have real content)
- P1: Stop detail panels, real about/contact info
- P2: Night mode ride, rain weather easter egg
