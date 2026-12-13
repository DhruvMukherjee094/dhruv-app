# Split with friends — Night Drive Design System

A single source of truth for all six mobile-first screens. Apply these tokens and component rules consistently; do not invent per-screen variants.

## 1. Visual theme & atmosphere

**Night Drive** is a confident, calm, after-dark utility for friends travelling together. It feels like a well-designed finance tool with the energy of a late-night road trip: charcoal surfaces, crisp typography, precise numbers, and one fresh mint accent. The interface is dense enough to make money status scannable, but never cramped.

- Density: Daily App Balanced (6/10).
- Variance: Offset Asymmetric (5/10). Use deliberate left alignment and clear grouping, not decorative asymmetry.
- Motion: Fluid CSS (4/10). Small, tactile transitions; no distracting loops.
- Product voice: direct, friendly, Indian English. Use ₹ with Indian digit grouping (₹18,460; ₹1,20,000). Never use dollars.
- Default viewport: 390 × 844 px mobile. Design for 360 px width first; gracefully expand to tablet/desktop.

## 2. Colour palette & roles

Use this exact dark palette on every screen. There is one accent family; semantic red is reserved only for destructive/error feedback and semantic green is not a second brand accent.

| Token | Hex | Use |
|---|---|---|
| Asphalt | `#111416` | App canvas / page background |
| Raised Asphalt | `#191F21` | Main cards, sheets, input surfaces |
| Elevated Slate | `#232B2D` | Nested cards, selected rows, pressed surfaces |
| Hairline | `#354043` | Dividers, subtle outlines, input borders |
| Primary Ink | `#F4F7F6` | Main headings, amounts, primary labels |
| Secondary Ink | `#B2BEBA` | Supporting text, labels, metadata |
| Muted Ink | `#7D8B86` | Placeholder, timestamps, disabled text |
| Night Mint | `#9AF2D0` | Primary CTA, selected controls, focus ring, positive balance |
| Mint Deep | `#153C32` | Subtle mint-tinted fills behind positive balance |
| Owed Coral | `#FF897D` | Negative balance / amount owed / destructive feedback only |
| Warning Amber | `#F0C47A` | Pending settlement / caution only |

Contrast rules: primary text on Asphalt and Raised Asphalt must meet WCAG AA. Do not put Secondary Ink on Mint. Use Primary Ink on Night Mint buttons. Never use pure black, purple, electric blue, neon gradients, or glow effects.

## 3. Typography

- **Typeface:** `Geist` for all interface text; `Geist Mono` for amounts, dates, and numeric identifiers. Load local/web font files where available; fallback to `system-ui, sans-serif` and `ui-monospace` respectively.
- **Screen title:** 26 px / 32 px line-height, weight 650, tracking -0.6 px.
- **Section heading:** 16 px / 22 px, weight 650.
- **Card title / person name:** 15 px / 20 px, weight 600.
- **Body / form value:** 16 px / 24 px, weight 450.
- **Amount emphasis:** 28 px / 34 px, Geist Mono, weight 650, tracking -0.5 px.
- **Secondary amount:** 18 px / 24 px, Geist Mono, weight 600.
- **Label:** 13 px / 18 px, weight 600.
- **Helper / metadata:** 12 px / 16 px, weight 450.
- **Button:** 16 px / 20 px, weight 650.

Never shrink essential body copy below 14 px. Use tabular numerals for all currency values so rows align.

## 4. Spacing & layout

Use a 4 px base spacing scale only: `4, 8, 12, 16, 20, 24, 32, 40, 48`.

- Screen side padding: 20 px (16 px minimum at 360 px viewport).
- Top safe-area padding: respect device safe area; content begins 12–16 px below it.
- Between major sections: 28–32 px.
- Between section title and content: 12 px.
- Form field vertical gap: 20 px.
- Card internal padding: 16 px; compact rows: 12 px vertical / 14–16 px horizontal.
- List row minimum height: 64 px; interactive rows: 56 px minimum.
- Bottom CTA dock: 16 px padding plus safe-area inset; keep content scrollable above it.
- Maximum content width: 520 px, centered on larger screens.
- Use a single column on mobile. On wider screens, retain a readable centered column; do not stretch form fields edge to edge.

## 5. Corner roundness, borders & elevation

- Small controls / chips: 10 px radius.
- Inputs / list rows: 14 px radius.
- Standard cards: 18 px radius.
- Large summary panel / bottom sheet: 22 px radius.
- Full pill only for compact status chips and avatar circles, not every button.
- Borders: 1 px Hairline. Prefer borders and tonal separation over shadows.
- Elevation: one restrained shadow only for floating bottom sheets and sticky CTA dock (`0 12px 32px rgba(0,0,0,.24)`). No outer glow.

## 6. Component styling

### Buttons

- Primary: full-width Night Mint fill, Primary Ink label, 56 px height, 14 px radius, 16 px horizontal padding. Leading plus/check icon optional. Minimum tap target 48 px.
- Secondary: Raised Asphalt fill, 1 px Hairline border, Primary Ink label, same height and radius.
- Tertiary: transparent, Secondary Ink label; minimum 44 px target.
- Destructive: transparent or Raised Asphalt with Owed Coral text; never use as primary CTA unless confirming a destructive action.
- States: pressed shifts down 1 px and darkens slightly; disabled uses Muted Ink and subdued fill; focus uses 2 px Night Mint outline with 2 px offset. No glow.

### Cards

- Standard card: Raised Asphalt, 1 px Hairline border, 18 px radius, 16 px padding.
- Summary card: Elevated Slate surface, 22 px radius, 20 px padding; total amount receives strongest typographic emphasis.
- Avoid nesting cards inside cards. Use dividers for internal grouping.

### List rows

- Transparent or Raised Asphalt background depending on context; 1 px Hairline divider between rows.
- Minimum 64 px height, 12 px vertical padding; icon/avatar 36 px; name 15 px semibold; supporting line 12 px Secondary Ink; amount aligned right in 15–16 px Geist Mono.
- Positive amount uses Night Mint; amount owed uses Owed Coral; neutral amount uses Primary Ink.
- Entire row is a tap target when interactive. Do not rely on colour alone: include text such as “Gets back” and “Owes”.

### Inputs & selection controls

- Label above field, 13 px semibold Secondary Ink, 8 px gap.
- Field: Raised Asphalt, 1 px Hairline border, 14 px radius, minimum 56 px height, 16 px horizontal padding, 16 px Primary Ink value.
- Placeholder: Muted Ink. Focus: Hairline becomes Night Mint with a 2 px focus ring. Error: Owed Coral border and inline 12 px error below field.
- Amount field: show a fixed ₹ prefix; right-aligned Geist Mono value; numeric keypad affordance.
- Person picker: avatar + name + selected checkbox. Selected state uses Elevated Slate and Night Mint check; never communicate selection by tint alone.
- Split selector: “Everyone” preset plus individually selectable participants; show selected count and each person's share before submit.
- Chips: 36 px high, 10 px radius, Raised Asphalt; selected chip uses Mint Deep with Night Mint border/text.

## 7. Navigation, icons & motion

- Use simple 1.75 px stroke line icons, 20–22 px, consistent family (Lucide-style). Icons support labels; they never replace essential labels.
- Top bar: back action at left, screen title, optional contextual action at right. Avoid bottom navigation on the six focused task screens; use back and clear primary CTA.
- Motion: 160–220 ms ease-out for state changes; spring-like press response (stiffness 100, damping 20) where supported. Animate transform and opacity only.
- Respect `prefers-reduced-motion`. No perpetual pulsing, shimmer, or animated gradients.
- Loading: skeleton blocks matching final layout. Offline retry may use a subtle static network icon.

## 8. Screen specifications

All six screens use only the tokens and components above. Sample trip data is consistent wherever relevant: **Goa long weekend**, participants **Aditi, Kabir, Neha, Rohan**. Sample settled data is illustrative and must reconcile mathematically in a production implementation.

### Screen 1 — Create a trip

Purpose: create a named trip and add friends before recording expenses.
- Top bar: back arrow; title “New trip”.
- Screen heading: “Where are you going?” with helper “Start a shared tab for the group.”
- Field 1: label “Trip name”; placeholder “e.g. Goa long weekend”.
- Section “Add friends”: searchable input “Search by name or phone”; invite/add friend row with avatar initials, name and Add control. Show added friends as selected list rows with remove affordance.
- Include a subtle participant count (“You + 3 friends”).
- Sticky primary CTA: “Create trip”. Disabled until trip name is non-empty and at least one friend is added; show inline validation rather than a toast-only error.

### Screen 2 — Trip home

Purpose: answer “how much have we spent, and who owes whom?” immediately.
- Top bar: trip name “Goa long weekend”; member count; overflow action.
- Summary card: “TOTAL SPENT” **₹18,460**; supporting line “4 people · Equal split ₹4,615 each”.
- Balances section with four compact person rows: Aditi — “Gets back ₹1,240” (positive); Kabir — “Owes ₹780”; Neha — “Gets back ₹540”; Rohan — “Owes ₹1,000”. Include avatars/initials and explicit labels.
- Recent expenses list: Scooter rental — ₹3,200 — Paid by Aditi; Groceries — ₹1,450 — Paid by Rohan; Dinner at Gunpowder — ₹3,260 — Paid by Neha; Fuel & tolls — ₹2,150 — Paid by Kabir; Stay at Candolim — ₹8,400 — Paid by Aditi. Use icon, title, payer and right-aligned amount.
- Sticky primary CTA: “+ Add expense”. Secondary text action “Settle up” near balances or in top-level trip actions.

### Screen 3 — Add expense

Purpose: record a shared cost accurately with clear payer and split controls.
- Top bar: back; title “Add expense”.
- Field “What was it for?” placeholder “e.g. Dinner, taxi, stay”.
- Large amount field with ₹ prefix, placeholder “0.00”.
- “Paid by” selector: single-select person rows/chips; default current user only if known, otherwise require explicit selection.
- “Split between” section: “Everyone” selected by default; list all trip members with checkboxes and share preview. Show equal per-person share when equal split is selected. Provide an “Edit split” affordance for custom amounts, but do not clutter the default view.
- Sticky primary CTA: “Save expense”. Disable until description, valid positive amount, payer and at least one split participant are set. Keep validation inline.

### Screen 4 — Settle up

Purpose: show the simplest transfers that clear the group's net balances.
- Top bar: back; title “Settle up”.
- Intro: “A few payments and everyone is even.”
- Summary strip: “4 people · 2 suggested payments” (sample count is illustrative; calculate from live balances).
- Payment rows use “Kabir pays Aditi ₹780” and “Rohan pays Aditi ₹460” as illustrative transfer examples; show payer avatar → receiver avatar, amount right-aligned, and a clear “Mark as paid” secondary action. Do not claim these sample amounts reconcile with the sample balances unless the ledger calculation confirms it.
- Add a small “How this is calculated” explainer link/expandable note. Include a completed state using a muted check and “All settled — everyone is even”.
- Avoid a large payment CTA unless the product actually processes payments; “Mark as paid” records an offline settlement only.

### Screen 5 — Empty state: new trip, no expenses

Purpose: make the first action obvious without suggesting the trip is broken.
- Keep the same trip header and participant context.
- Summary card displays “₹0” and “No expenses yet”.
- Centered empty illustration: a simple outlined receipt / shared wallet motif in Secondary Ink with a small Night Mint detail; no emoji, no stock photo.
- Heading: “The trip tab starts here”. Body: “Add the first expense and we’ll split it across your friends.”
- Primary CTA: “+ Add first expense”. Secondary tertiary action: “Invite another friend” if fewer than expected participants.

### Screen 6 — Error states

Design two distinct error compositions using the same dark system; keep recovery prominent.

**6A — Trip not found**
- Centered but vertically balanced content, small outlined map-pin/receipt icon in Muted Ink.
- Heading: “Trip not found”. Body: “This trip may have been deleted, or you may not have access to it.”
- Primary action: “Back to my trips”. Secondary tertiary action: “Try another link”. Do not expose internal IDs.

**6B — No internet, try again**
- Inline banner at top of the current screen where possible; for a blocking state, use a centered network-off icon.
- Heading: “No internet connection”. Body: “Check your connection and try again. Your changes are safe on this device only if they were saved locally.” Do not promise offline persistence unless implemented.
- Primary action: “Try again”. Secondary tertiary action: “Keep working offline” only if offline mode exists; otherwise omit.
- Retry uses a visible pressed/loading state and returns to the prior screen on success. Preserve form values after a transient failure.

## 9. Responsive and accessibility rules

- Mobile-first; single column below 768 px; no horizontal scrolling.
- Every interactive target at least 44 × 44 px; primary CTA height 56 px.
- Use semantic labels, visible focus, keyboard navigation, and screen-reader text for icon-only controls.
- Balance status always includes text (“Gets back”, “Owes”) as well as colour.
- Currency formatting uses Indian grouping and `₹`; do not truncate amounts.
- Respect safe areas and ensure sticky CTA never obscures the last field or list item.

## 10. Anti-patterns — never do

- No light theme variants or per-screen palette changes.
- No purple/blue neon, gradients, glow shadows, pure black, or oversaturated accents.
- No Inter, generic serif, emoji, decorative stock photography, or generic placeholder branding.
- No three equal-width feature-card rows, no nested-card stacks, no overlapping content.
- No tiny labels, low-contrast metadata, icon-only money status, or colour-only selection.
- No fake settlement arithmetic; calculate net balances from the ledger before presenting suggested transfers.
- No payment-processing implication when “Mark as paid” is only an offline record.
- No claims that unsaved changes are safe offline.

## 11. Stitch generation instruction

Generate the six screens as one cohesive mobile app. Treat this file as the only source of truth. Use identical colour tokens, type scale, spacing, radii, buttons, cards, rows, and inputs across all screens. Build each screen at 390 × 844 px first, then verify at 360 px width. Prioritise legible financial information, clear debt direction, accessible tap targets, and a persistent bottom CTA where specified. Do not introduce new colours, fonts, component shapes, or visual effects.
