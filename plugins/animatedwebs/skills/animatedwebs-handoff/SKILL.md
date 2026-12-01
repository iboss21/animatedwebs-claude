---
name: animatedwebs-handoff
description: "Turn an AnimatedWebs template, with the user's brand already in it, into one complete prompt for another AI builder (Lovable, Bolt, v0, Cursor, Windsurf, Replit). Use when the user wants to build an AnimatedWebs design in another tool, asks for 'a prompt for Lovable' or similar, or wants to move a page built here into another builder."
---

# Hand an AnimatedWebs build to another AI builder

Other builders rewrite whatever they do not see. A good hand-off carries a finished starting point, not a description of one.

## Steps

1. **Pick the template** as in the `animatedwebs-site` skill: `search_catalog`, then `get_template` (without the prompt) to see the access level. A Pro template needs Pro or Lifetime, or spends one Prompt Pack credit: call `get_account` and tell the user before a credit is spent.
2. **Quick route.** If the user just wants to open the template in Lovable, v0 or Bolt, call `open_builder` with the slug and give them the links it returns.
3. **Custom route.** Otherwise call `get_template` with `include_prompt` true and write one prompt in this order:
   - One line of intent: "Build this page exactly as described, then add the sections below."
   - The page's motion moment in one sentence, and the rule that it stays the loudest thing on the page.
   - Brand: name, one-line offer, audience, palette as hex values with roles (ground, ink, accent), fonts with weights (defaults in `../animatedwebs-site/house-style.md`).
   - The template's build prompt, with the user's name, copy and colours already swapped in. Never shorten its motion, shader or timing instructions.
   - Sections to add, each with the user's real copy.
   - Rules: keep the canvas and animation code as given; reduced-motion still frame; no sideways scroll at 390px; render loop paused off screen; no invented testimonials, ratings or awards; media only from the user.
   - A stack note: in React builders, mount any 3D scene in a client component with a ref and clean up the renderer on unmount.
4. **Too long for the builder?** Split it: first message with the template and "build exactly this", second with the sections.
5. **Licence.** A Pro prompt is licensed to the signed-in user for their own and their clients' projects. Give it to the user only; never publish it in a public repository, document or post.
