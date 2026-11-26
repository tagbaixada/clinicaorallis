# Orallis Design System & UX Audit

## Design direction
Warm, natural, sophisticated, organic, minimalist, delicate. Signature moment: editorial hero with refined serif headline, asymmetrical real reception photo, olive accents, generous whitespace. Real clinic photography only—no stock/AI imagery on final site. Current lettermark is a placeholder; replace with official logo.

## Typography
Display: Times New Roman, serif. Body/UI: Montserrat (verify loading/licensing). Use fluid headline scale, compact headline leading, comfortable body leading, and local/system fallback; avoid layout shift.

## Colors
Olive light #929D7B; institutional green #4C6442; deep brown #4D2D18; warm cream #F5F2EA (working approximation); soft green-gray #E7E9E2; off-white #F6F6F1.

## Spacing
4px-based scale: 4, 8, 12, 16, 24, 32, 48, 64, 80. Section spacing exceeds internal grouping spacing.

## Components
Primary CTA green filled; secondary plain arrow link; outline CTA; specialties cards with fine top accent; review cards with fine border; fixed WhatsApp action with accessible name and focus. Mostly flat surfaces and fine borders; keep elevation minimal.

## UX/accessibility audit (pre-launch)
| Finding | Severity | Fix | Status |
|---|---:|---|---|
| 12 real photo assets missing | 3 | Add clinic-owned/approved photos and inspect crop | Pending |
| Official logo not in code | 3 | Replace text logo placeholder | Pending |
| Review permissions and source not verified | 3 | Confirm patient consent, name display and quote fidelity | Pending |
| Services, hours, facts need confirmation | 3 | Verify current information with clinic | Pending |
| Mobile/keyboard/contrast QA not performed | 3 | Test browser/device, focus, tap targets, reduced motion | Pending |
| Production build not confirmed | 4 | Install dependencies and run production build | Pending |
| WhatsApp/map links not click-tested | 2 | Validate links and destination | Pending |

UX baseline: clear anchor nav, descriptive alt text after images selected, visible keyboard focus, tap targets ~44px, avoid disruptive motion and honor reduced-motion.