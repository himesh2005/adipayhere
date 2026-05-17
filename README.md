# adipayhere

A tiny love-note landing page disguised as a GPay scanner QR. Scan the QR with
any phone camera and it opens the website instead of asking for a payment.

## Run locally

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build into dist/
```

## Regenerate the QR after deploy

The QR is a PNG/SVG card committed at the repo root (`gpay-qr.png`,
`gpay-qr.svg`). It encodes the deployed website URL. After every redeploy with
a new URL, regenerate it:

```bash
npm run qr https://your-deployed-url/
```

Then share the new `gpay-qr.png` with the recipient.

## Stack

- Vite + React 18
- framer-motion (animations)
- qrcode + sharp (offline QR/SVG/PNG generation)
- Cat photos via [cataas.com](https://cataas.com) (free Cat-as-a-Service API)
