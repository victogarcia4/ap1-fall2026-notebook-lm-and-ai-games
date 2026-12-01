# Accessibility controls

The floating **ADA Accessibility** button (or **Alt+A**) opens reading controls and an accessibility statement. The panel uses a native modal dialog for keyboard focus containment, background inertness, Escape dismissal, and focus return.

Controls apply across the portal and its existing dialogs:

- Text size: 100%, 115%, 130%, 150%, or 200%.
- Normal, wide, or extra-wide letter and word separation.
- Standard or relaxed line spacing (1.85).
- Black-on-white high contrast and visible selected-control states.
- Link/button underlines and stronger keyboard focus indicators.
- Reduced motion, including pausing the scrolling banner. Device reduced-motion preferences are also respected.
- Reset to defaults.

Preferences use the separate `biol2401_assignment_accessibility_v1` localStorage key. Malformed or unavailable storage falls back safely. Resetting these preferences does not reset assignment, student, or game data. A skip link targets the main content.

The statement directs students to the instructor and Lone Star College Disability Services for barriers, alternative formats, or accommodations. Controls support access without representing a certification of full ADA/WCAG compliance. External services and materials retain their own accessibility behavior.

## Verification

- TypeScript: `npx tsc --noEmit`.
- Production bundle: `npm run build`.
- Chromium browser checks: all controls, selected-state styling, settings after refresh, reset, all three course tabs, Escape/Alt+A, focus containment and return, device reduced motion, mobile panel reflow at 200% with extra letter and relaxed line spacing, and absence of page errors.
- Visual review: desktop default/high contrast; mobile default and enlarged reading settings.

These checks do not constitute a full site accessibility audit or assistive-technology certification. Screen-reader and physical-device testing have not been performed.

## Source baseline

This update starts from the version published on the requested Netlify site, commit `d97ce05ddb2e083e96451ac0a7a9c712100e7ea7` on `agent-6b0e0e6273`, preserving its Lone Star College colors and North Harris logo. At implementation time `main` was behind that deployed version. The update includes those already-published branding commits when bringing `main` forward.
