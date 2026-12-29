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
