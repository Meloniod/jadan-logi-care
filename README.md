# Jadan Holdings Logistics

A premium B2B ground-transport and fleet-fulfilment website built with React, TypeScript, Vite and GSAP.

## Business positioning
Jadan Holdings (Pty) Ltd operates a partner-fleet model tailored to each client programme. It works with vetted, licensed commercial operators under formal service-level agreements, with direct Co-Director oversight and a single accountable client contact. The website describes Jadan as a local trade fulfilment partner, not a travel or hospitality operator.

## Website content
- Dedicated daily and 24-hour fleet retainers
- Crew and team rotations between hotels, venues and operational sites
- Scheduled and on-call O.R. Tambo and Lanseria airport transfers
- White-label transport execution for DMC and corporate partners
- Late-model Hyundai Staria Executive / Luxury MPVs; V-Class and Kombi / Caravelle equivalents on request
- Passenger capacity: up to 8 point-to-point, or 5–6 with full luggage / golf bags
- Kyalami event programme pricing for 4–12 January 2027, with early standby from 3 January

The Kyalami rates displayed are indicative B2B trade rates, excluding VAT, and subject to final itinerary, vehicle allocation and written confirmation. The included operating radius is 60 km; excess mileage is R10.50/km.

## Stack
- React 19 + TypeScript
- Vite
- GSAP + ScrollTrigger
- Lucide React
- Responsive CSS design system

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Deploy to Vercel

This repository is configured for Vercel's Vite build flow.

1. Import `Meloniod/jadan-logi-care` into Vercel.
2. Select the `feat/luxury-logistics-website` branch for the preview deployment, or use the merged production branch when ready.
3. Keep the project root directory set to the repository root.
4. Confirm the detected framework is **Vite**. The repository's `vercel.json` specifies:
   - Install command: `npm install`
   - Build command: `npm run build`
   - Output directory: `dist`
5. Deploy. No environment variables are currently required for the static website or its mailto enquiry handoff.

The rewrite in `vercel.json` sends application routes to the Vite entry point so client-side navigation and direct URL visits resolve correctly. Static assets are still served as files by Vercel.

## Before launch
- The enquiry form opens the visitor's default email application with a pre-addressed, pre-filled message to jadanholdings@outlook.com. The visitor must review and press Send. For direct website submission without requiring the visitor's email app, connect a server-side email provider / CRM.
- Confirm all public-facing business wording, rate validity and programme availability with Jadan.
- Replace stock photography with verified photographs of the actual allocated vehicles once programme requirements are confirmed.
- Provide assigned-unit compliance documents directly to clients during booking / confirmation; do not publish personal or sensitive driver documents publicly.
- Confirm privacy notice, POPIA handling and any required website legal information.

## Contact details supplied for the website
- Kaya Jajula, Co-Director
- +27 82 677 5337
- jadanholdings@outlook.com

## Brand palette
- Royal navy: `#101D50`
- Regal purple: `#56318A`
- Champagne gold: `#E9B936`
- Warm ivory: `#F7F6F3`
