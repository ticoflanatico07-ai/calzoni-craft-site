- AI calls live in Lovable Cloud edge functions (supabase/functions); menu list for recommendations lives in recomendar-pizza/index.ts — keeps the key server-side.
- Keep the contact section's weekly schedule in BUSINESS_HOURS in src/lib/constants.ts so the displayed schedule and business-rule tests share one source.

- Use the shared Embla-based MediaCarousel for photos and review images rather than oversized CSS marquees, to keep media visible and swipeable on mobile.
- Keep approved size prices, contacts and loyalty quantities in constants.ts with rule tests, so presentation uses one source of truth.
- Reserve balanced side gutters matching the fixed WhatsApp control and hide its mascot on mobile, so controls do not cover content; keep the hero centered and the sections below left-aligned.
