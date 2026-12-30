<p align="center">
  <a href="https://animatedwebs.com"><img src="assets/banner.png" alt="AnimatedWebs for Claude Code: cinematic websites built by Claude" width="100%"></a>
</p>

<p align="center">
  <b>Claude Code plugin</b> · MCP with 16 tools · 1,900+ templates · Version 1.7.0 · Status: live
</p>

<p align="center">
  <b>Turn a one-line brief into a production-ready animated website, without leaving Claude Code.</b><br>
  Cinematic templates, live WebGL scenes, video backgrounds, UI components and design systems, delivered through one plugin.
</p>

<p align="center">
  <a href="https://animatedwebs.com">Website</a> ·
  <a href="https://animatedwebs.com/templates">Template library</a> ·
  <a href="https://animatedwebs.com/mcp">Documentation</a> ·
  <a href="https://animatedwebs.com/pricing">Pricing</a> ·
  <a href="https://animatedwebs.com/contact">Support</a>
</p>

<br>

<p align="center">
  <a href="https://animatedwebs.com/templates"><img src="assets/showcase.gif" alt="Four AnimatedWebs templates playing live: Noesis, Orchid, Amethyst and Atlas" width="100%"></a>
</p>

## Overview

AnimatedWebs is a library of more than 1,900 animated website templates, each with a complete build prompt and hundreds with a playable live demo. This plugin connects Claude Code to that library through the AnimatedWebs MCP server and adds skills and commands that know how to use it.

Describe what you need. Claude finds the closest designs, shows you the live demos, and builds the one you choose into your project with its motion, typography and layout intact.

- **Templates.** Full sites and hero sections with scroll storytelling, WebGL, shaders and particle scenes.
- **Cinematic Backgrounds.** Seamless video loops for hero sections, ready to drop in.
- **UI Library.** Animated components with source code, plus AI generation and refinement.
- **Styles.** Design systems as DESIGN.md, Tailwind theme, CSS variables or tokens.
- **Design.** A private design workspace with built-in AI.

## Installation

In Claude Code, add the marketplace and install the plugin:

```text
/plugin marketplace add iboss21/animatedwebs-claude
/plugin install animatedwebs@animatedwebs
```

Searching, template details and live demos work right away, without an account. When you want a build prompt, component source or your saved items, sign in to AnimatedWebs in your browser. A free account is enough to start.

**Using another MCP client?** Connect the server directly:

```bash
claude mcp add --transport http animatedwebs https://mcp.animatedwebs.com
```

Setup guides for Cursor, Codex, VS Code, Windsurf and Antigravity are at [animatedwebs.com/mcp](https://animatedwebs.com/mcp).

## Quick start

Ask in plain language. The right skill takes over:

> *Build a premium landing page for my architecture studio, dark and cinematic.*

> *Give this page a hero with a slow video background, something calm and blue.*

> *Find me a particle scene for an AI product and apply it to my Next.js app.*

## Commands

| Command | Description |
|---|---|
| `/animatedwebs:site <business>` | Selects the best-matching template and builds the complete site |
| `/animatedwebs:browse <style>` | Lists matching templates with links to their live demos |
| `/animatedwebs:hero <idea>` | Replaces the current hero with a cinematic one |
| `/animatedwebs:background <mood>` | Adds a cinematic video background to the hero |
| `/animatedwebs:gradient <style>` | Adds a live animated WebGL gradient from Gradient Studio behind the hero |
| `/animatedwebs:component <idea>` | Adds an animated UI component from the library, or generates one |
| `/animatedwebs:style <mood>` | Applies a design system as tokens, theme and variables |
| `/animatedwebs:design` | Shows your Design workspace link and AI allowance |
| `/animatedwebs:save [item]` | Saves a template, component or background to your favourites, or lists what you saved |
| `/animatedwebs:request [brief]` | Asks the AnimatedWebs team for a template the library does not have, or checks your earlier requests |
| `/animatedwebs:check [url]` | Screenshots the page at five scroll checkpoints on desktop and phone, reports what is wrong and fixes it |
| `/animatedwebs:handoff [builder]` | Writes one complete prompt that builds a template with your brand in Lovable, Bolt, v0, Cursor or Windsurf |

## Skills

| Skill | Used when you ask to |
|---|---|
| `animatedwebs-site` | build a full website or landing page |
| `animatedwebs-hero` | create or upgrade a hero section |
| `animatedwebs-backgrounds` | add a video or motion background |
| `animatedwebs-gradients` | add a live WebGL gradient background from Gradient Studio |
| `animatedwebs-components` | add animated UI components |
| `animatedwebs-style` | apply a visual style or design system |
| `animatedwebs-design` | work in Design |
| `animatedwebs-motion-check` | check a page at scroll checkpoints on desktop and phone, then fix what it finds |
| `animatedwebs-handoff` | write a complete prompt for Lovable, Bolt, v0, Cursor or Windsurf |

## MCP tools

The server at `https://mcp.animatedwebs.com` exposes 16 tools. Every tool carries MCP annotations (read-only, destructive, open-world) and an icon.

| Area | Tools |
|---|---|
| Search | `search_catalog` (templates, components, backgrounds, styles, creators; `kind`, filters, empty query browses, `cursor` pages) · `list_categories` |
| Templates | `get_template` (details; `include_prompt` adds the build prompt) · `open_builder` (Lovable, v0 and Bolt links) · `request_template` · `manage_request` |
| UI Library | `get_component` (details; `include_source` adds the code) · `generate_component` · `refine_component` |
| Cinematic Backgrounds | `get_background` |
| Styles | `get_style_reference` |
| Account and community | `get_account` (plan, usage, your items, the Design workspace) · `get_pricing` · `get_creator` · `save_item` · `send_feedback` |

The server also offers five MCP prompts: `build_animated_site`, `upgrade_hero`, `add_ui_component`, `generate_ui` and `design_with_animatedwebs`.

Earlier versions listed `search`, `get_template_prompt`, `get_component_source`, `open_in_builder`, `get_request_status`, `list_my_items`, `search_templates`, `search_components`, `search_everything`, `search_backgrounds`, `search_styles`, `search_creators`, `list_component_categories` and `get_design_workspace`. Those names still work when called but are no longer listed; see `docs/MCP-TOOLS.md` in the AnimatedWebs repository.

## Featured templates

<table>
  <tr>
    <td width="33%"><a href="https://animatedwebs.com/templates/saffronmere-palace-hotel"><img src="assets/templates/saffronmere-palace-hotel.jpg" alt="Saffronmere palace hotel scroll film"></a><br><b>Saffronmere</b><br><sub>Scroll film · Hotel</sub></td>
    <td width="33%"><a href="https://animatedwebs.com/templates/aldermere-private-office-miami"><img src="assets/templates/aldermere-private-office-miami.jpg" alt="Aldermere private real estate office"></a><br><b>Aldermere</b><br><sub>Real footage, sideways scroll · Real estate</sub></td>
    <td width="33%"><a href="https://animatedwebs.com/templates/tellerhall-chophouse-dallas"><img src="assets/templates/tellerhall-chophouse-dallas.jpg" alt="Tellerhall Chophouse with a seat picker"></a><br><b>Tellerhall</b><br><sub>Video, table picker · Restaurant</sub></td>
  </tr>
  <tr>
    <td width="33%"><a href="https://animatedwebs.com/templates/noesis-research-brain"><img src="assets/templates/noesis-research-brain.jpg" alt="Noesis AI Research Brain"></a><br><b>Noesis</b><br><sub>WebGL constellation brain · AI / SaaS</sub></td>
    <td width="33%"><a href="https://animatedwebs.com/templates/orchid-ai-studio"><img src="assets/templates/orchid-ai-studio.jpg" alt="Orchid AI Creative Studio"></a><br><b>Orchid</b><br><sub>Cinematic video hero · AI studio</sub></td>
    <td width="33%"><a href="https://animatedwebs.com/templates/amethyst-expeditions"><img src="assets/templates/amethyst-expeditions.jpg" alt="Amethyst Expeditions"></a><br><b>Amethyst</b><br><sub>Cinematic video hero · Travel</sub></td>
  </tr>
  <tr>
    <td width="33%"><a href="https://animatedwebs.com/templates/chrome-capital-fintech"><img src="assets/templates/chrome-capital-fintech.jpg" alt="Chrome Capital Fintech"></a><br><b>Chrome Capital</b><br><sub>Liquid chrome film · Fintech</sub></td>
    <td width="33%"><a href="https://animatedwebs.com/templates/aurora-lagoon-retreat"><img src="assets/templates/aurora-lagoon-retreat.jpg" alt="Aurora Lagoon Retreat"></a><br><b>Aurora Lagoon</b><br><sub>Cinematic video hero · Wellness</sub></td>
    <td width="33%"><a href="https://animatedwebs.com/templates/atlas-ai-agents-scene"><img src="assets/templates/atlas-ai-agents-scene.jpg" alt="Atlas AI Agents Particle Scene"></a><br><b>Atlas</b><br><sub>Morphing particle scene · AI agents</sub></td>
  </tr>
</table>

<p align="center"><a href="https://animatedwebs.com/templates"><b>Browse all 1,900+ templates →</b></a></p>

## Plans

| | Free | Pro |
|---|---|---|
| Free templates on animatedwebs.com | Unlimited | Unlimited |
| Full build prompts through your AI app | 3 free ones a day | Every template |
| Pro templates, backgrounds and component source | | Included |
| Download with the demo's source files (.zip) | Free templates | Every template with a demo |
| AI component generations | 5 a day | 100 a day |
| Design AI requests | 25 a day | 250 a day |
| Commercial licence for client work | | Included |

Pro is $19 a month or $149 a year. One-time Prompt Packs and Lifetime access are also available. See [animatedwebs.com/pricing](https://animatedwebs.com/pricing).

## Security and privacy

- Sign-in uses OAuth in your browser. The plugin stores no passwords or API keys.
- Tools that only read data are marked read-only, so your client can run them without extra prompts.
- Your code stays in your environment. The server returns templates and references; it never reads your project files.

Details are in the [Privacy Policy](https://animatedwebs.com/privacy).

## Support

Questions and account help: [animatedwebs.com/contact](https://animatedwebs.com/contact). Bugs and template requests: [open an issue](https://github.com/iboss21/animatedwebs-claude/issues/new/choose). Security reports: see [SECURITY.md](SECURITY.md). You can also request a template from inside Claude with the `request_template` tool.

## Legal

AnimatedWebs templates, prompts, demos and media are licensed under the [AnimatedWebs Terms](https://animatedwebs.com/terms). The plugin manifest and skills in this repository are provided for use with the AnimatedWebs service.

Release notes are in [CHANGELOG.md](CHANGELOG.md) and the repository licence is in [LICENSE.md](LICENSE.md).

Claude and Claude Code are trademarks of Anthropic, PBC. Other names mentioned belong to their respective owners.

<p align="center"><sub>© 2026 AnimatedWebs</sub></p>
