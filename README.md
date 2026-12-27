# BOOST Public Workshop Library
Approved V5.1 release candidate. Public repository and static Cloudflare Pages preview. No Vercel, participant authentication or database.

## Cloudflare Pages
Connect this repository, production branch main, framework preset None, no build command, output directory public. Test the preview before adding workshops.boostpathways.org. Preview is publicly accessible unless separately protected. Noindex is not access control.

## Media and AI
Add verified URLs in public/workshop-media.js. The 48-hour workshop is configured; the remaining videos must be connected before final release. Do not add credentials, participant data or private configuration to this public repository. Rosie remains offline until a separate restricted guest endpoint is implemented with input limits, rate limits, bot mitigation and cost controls. No authenticated participant data access. Test microphone transcription and video playback over HTTPS.

## Attribution
Owner confirmed previous O*NET assessment/database and Lightcast public-use licensing reviews. Keep existing participant-facing attribution and disclaimers.

## Release checks
Validate all 30 O*NET illustrations, eight workshop activities and reports, desktop/mobile layout, career videos, and guest AI before public launch. Remove noindex only if desired after approval.

## Public workshop welcome (Pinal)
The workshop home URL opens the welcome door once per browser tab; direct workshop hash links are preserved. Visitors can choose private access or opt in to sharing name, self-reported email and workshop engagement with authorized Pinal staff. Pinal visitors may share; all other visitors use private access. The access door stores only an opaque session token and expiry in sessionStorage, never the contact details. Cloudflare Turnstile, a separate registration quota and payload-bound short-lived attestations protect registration. Engagement uses conservative server-capped visible/recent activity estimates; no enrollment or TalentSync link. The approved visitor retention is 180 days after the last visit. Résumé 101 is a separate same-origin lesson page, follows the same access door and visitor session, and uses the existing optional Guest Rosie service. Its seven videos are served as static MP4 assets. The prompt and conversation stay in-page unless the visitor explicitly sends them to Rosie. API: boost-workshop-engagement (BOOST Supabase), source and schema in BOOST_Pathway-Portal.

Test the welcome logic with `node tests/workshop-welcome.test.cjs`.

Interviews 101 uses a same-origin dedicated page and 24 static captioned videos. Career-area selection swaps questions four and five. Recordings remain in the browser; only reviewed answer text can be sent to optional Guest Rosie after consent and Turnstile. Automatic speech transcription is not yet connected. Workshop engagement shares only the existing visitor metadata with the `interviews` slug.
