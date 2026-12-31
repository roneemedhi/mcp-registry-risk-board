# MCP Registry Risk Board

> Govern MCP tools before they govern you.

Teams adopt Model Context Protocol servers one at a time, and each one quietly brings permissions, data access and an owner nobody wrote down. This board helps you assess a server before adoption, so the decision is recorded while it is still cheap to say no.

🚀 **Live Interactive Demo:** [Launch App](https://mcprisk.productbyronee.me)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

![MCP Registry Risk Board showing Govern MCP tools before they govern you, control score 64 and the permission register](docs/preview-desktop.jpg)

![Phone preview](docs/preview-phone.jpg)

## Who it is for

Platform, security and product teams deciding which MCP servers their organisation should allow.

## What it does

- Control score for your MCP estate, with register rules stated up front.
- Permission register, exposure, class and control rule for each entry, write access and PII access included.
- Read only by default, write access needs proof, every server has a named owner and a kill switch.
- Live inputs, recommendations and report export, saved on your device.
- AI Concept Atlas, 710 terms, covering least privilege, audit trail and sandboxing.

## What to try first

1. Pick a server you are considering and record what it can access.
2. Score permissions, data sensitivity and ownership.
3. Export the board for the adoption decision, with the riskiest item first.

## Batch 3 flagship revamp (prepared, not yet deployed)

- 3D risk walkthrough: orbit stations for write access, PII access, unreviewed, unsandboxed, unowned servers and overall risk, each showing its real computed risk contribution from your inputs, with hotspots, a guided tour, zoom, reset, an accessible station list, and a flat fallback for reduced-motion and low-power devices.
- Light and dark themes from semantic tokens, applied before first paint by an external `src/theme.js` (stored choice first, then system preference), so there is no flash of the wrong theme.
- Alignment pass: centred max-width layout, equal-height cards, 48px controls, no horizontal overflow from phone to wide desktop.
- Honest number limits: every numeric input is kept between 0 and 1,000,000, then inside its field range, with a plain-English explanation when an entry is corrected. Zero servers shows an honest empty-register state instead of a fake score. Zero, negative and over-cap examples are illustrated live in the app. Sample data is fictional and labelled as such.
- CSP-safe throughout: external scripts only, no inline scripts, handlers or style attributes.

## Status

Free to use, no sign-up, no payments. Premium help is enquiry only via [productbyronee.me](https://productbyronee.me).

## Run locally

```bash
python3 -m http.server 8000
# visit http://localhost:8000
npm test
```

## Tech stack

JavaScript, HTML and CSS, static site with no backend and no database. State saves on your device only. Searchable AI Concept Atlas, 710 terms across 12 categories, verified in source. English, Hindi and Spanish, dark and light, reduced-motion support.

## Contributing

Issues and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first, keep changes focused, and describe how you tested them. Never commit secrets, API keys or personal information.

## Licence

MIT, see [LICENSE](LICENSE).
