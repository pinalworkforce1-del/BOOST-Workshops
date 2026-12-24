# BOOST Public Workshop Library
Approved V5.1 release candidate. Public repository and static Cloudflare Pages preview. No Vercel, participant authentication or database.

## Cloudflare Pages
Connect this repository, production branch main, framework preset None, no build command, output directory public. Test the preview before adding workshops.boostpathways.org. Preview is publicly accessible unless separately protected. Noindex is not access control.

## Media and AI
Add verified URLs in public/workshop-media.js. The 48-hour workshop is configured; the remaining videos must be connected before final release. Do not add credentials, participant data or private configuration to this public repository. Rosie remains offline until a separate restricted guest endpoint is implemented with input limits, rate limits, bot mitigation and cost controls. No authenticated participant data access. Test microphone transcription and video playback over HTTPS.

## Attribution
Owner confirmed previous O*NET assessment/database and Lightcast public-use licensing reviews. Keep existing participant-facing attribution and disclaimers.

## Release checks
Validate all 30 O*NET illustrations, seven workshop activities and reports, desktop/mobile layout, career videos, and guest AI before public launch. Remove noindex only if desired after approval.

## Public workshop welcome (Pinal)
The workshop home URL now opens the welcome door once per browser tab; direct workshop hash links are preserved, and visitors can return to the welcome from the library header without losing in-page work. The door remembers only a private-browsing dismissal in sessionStorage. It sends no personal data or engagement events. Optional identified visitor tracking and Coach View engagement reporting remain pending approval of the data handling and retention policy. Existing Guest Rosie and video behavior are unchanged.

Test the welcome logic with `node tests/workshop-welcome.test.cjs`.
