# saha. — foundation build (demo)

*Your household, handled.*  All data is fictional (Pune home).

## Run it
```bash
npm install
npx expo start --web        # web preview, open at 390×844 (browser devtools, phone mode)
npx expo start              # then scan with Expo Go / use a dev build on a phone
npm run typecheck
npx expo export --platform web   # static build in dist/
```
Add `?d=A|B|C` to `/today` to open a direction directly. Reset demo data: More → Development.

## What's built
Identity + tokens + type primitives · welcome · 3-step onboarding (name, language with live Hindi/Marathi, demo household) ·
three Today directions with a dev switcher · bottom nav · People · staff profile · leave review (bottom sheet, undo) ·
meal planner (slot-by-slot, servings, share with cook) · foundation Plan / Inbox / More.

## Architecture
`src/design` tokens, `T` text primitive (Newsreader / Geist / Noto Devanagari), Rule/Button/TextLink/Glyph/Initial, Wordmark, art ·
`src/domain` typed models, seed, selectors, store, `HouseholdRepository` (AsyncStorage now → Supabase later) ·
`src/i18n` en + hi + mr (key fallback) · `src/components` Sheet, Toast, TabBar · `src/features/today` A/B/C · `src/app` Expo Router.

## Simulated / limitations
- Demo clock fixed at Tue 15 Dec, 9:41 am. Not time-of-day adaptive yet.
- Nothing is sent: invitations, "Share menu", call/message are simulated with toasts. No backend, auth, location, SMS, OTP.
- Dynamic sentences (summary, people lines) are English only; chrome and headlines are localised.
- Kitchen image is a labelled geometric placeholder. No photographs were added.
- Verified: web at 360×640, 390×844, 430×932 (screenshots in `docs/screenshots`), Android Hermes bundle compiles. Not run on a physical device or iOS.
- Vermilion on chalk is 4.3:1, so small vermilion text uses a darker `vermilionText` (#9C4630); vermilion itself is for marks, rules and ≥24px type.
