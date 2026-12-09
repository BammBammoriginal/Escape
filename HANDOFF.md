# Escape / Terra Incognita — handoff (2026-12-09)
Repository BammBammoriginal/Escape, branch main. Firebase project escape-10081 already created by owner, configuration NOT connected. Use Firebase extension to inspect actual project and finish setup. No paid services.

## Current implementation
Static HTML/CSS/JS, no build. index.html contains full-screen sequential scenes, optional ambient audio and external music, recruitment, three puzzles, interactive clock and particle finale. admin.html contains authenticated Mission Control, RSVP counts, seat assignment transaction, attempt detail, CSV export and deletion. firebase-connect.js loads pinned SDK 10.14.1; firebase-config.js deliberately null/empty; firestore.rules has UID placeholder. FIREBASE-SETUP.md describes activation. README may be stale. GitHub Pages serves the participant route and the date-switching preview. Browser tests covered both puzzle updates. Firestore emulator testing is pending. No live data collection until setup and tests succeed.

## Product requirements
One shared participant link, no roles; dates Europe/Berlin Dec 9, 12, 15. Event Dec 18 2026 19:30, 90 minutes, Finest Escape Bamberg / Tomb Hunter. Together from Erlangen Bahnhof by train, provisional departure by ~18:00. No promised dinner. First puzzle acrostic ERLANGEN BAHNHOF; second alphabet numbers BAMBERG; third clock 19:30. Preserve approved riddle wording, including Siebenschläfer and “Der Große hängt tiefer als der Kleine.” Finale greeting: “Die beste Expedition ist die, die wir gemeinsam erleben. Freue mich auf euch!” No “Bitte rechtzeitig vor Ort sein”.
Landing “The Lost Expedition / Eine unbekannte Reise.” Large diagonal red VERTRAULICH stamp over whole scene, mystical fog, sound toggle, full screen single scenes, not stacked cards. Get Started Solutions footer branding (not a registered company). Original supplied logo (person, mountain, orange route, GET STARTED) must be used, remove lower health-service text only; the footer displays the supplied image with its lower text cropped using CSS. A previous local v5 ZIP was a separate prototype, not authoritative code. Both original images in assets/ were supplied by the owner for this project. Preserve actual approved assets, avoid redraws. Verify external soundtrack URL/license and Wikimedia credits, preferably local licensed media.
Recruitment after intro: every invitee valued; six people maximum including organizer; RSVP by Dec 11; recruit others if unavailable. No implication of being a replacement. RSVP accepted/tentative/declined separate from seat confirmation; organizer alone confirms max five guests; no first-come-first-served. No individual statuses exposed to other guests. RSVP optional for play. Optional opt-in attempt logging default off; record only submitted answer/time/correctness, not keystrokes. Local play works without Firebase. Preview simulates locally only. Admin can see names, RSVP, attempts, progress derived from attempts, seats, export/delete. No passwords in repo.

## Next actions (priority)
1. Inspect actual files and git status. Connect Firebase project with extension; enable anonymous and email/password auth, authorized Pages domain, Firestore EU if not yet created. Set web config and authorized organizer UID; owner enters credentials securely. Never enable billing.
2. Review and test rules including cross-user access, consent, roster limit, duplicate IDs, preview isolation. Improve current implementation: persistent retry with stable attempt IDs, visible sync failures, prevent admin/participant session collisions, handle declined confirmed seats, self-visible seat status if wanted, safe cascade deletion and consent withdrawal. Avoid promises of tamper-proof client correctness. Test with separate browser sessions.
3. Check all puzzles (acrostic actually spells correct phrase), dates, mobile clock touch/drag, animation, music and giant stamp. Verify actual Pages deployment and all links.
4. Update docs, commit/push; delete test records, document manual deletion by 2027-01-31. Do not publish production data or family information.

## Links
Participant https://bammbammoriginal.github.io/Escape/
Dev https://bammbammoriginal.github.io/Escape/?preview=1
Admin https://bammbammoriginal.github.io/Escape/admin.html
Firebase https://console.firebase.google.com/project/escape-10081/overview

The ticket uses two punched rows read in opposite directions. The analog clock accepts half past seven. Both puzzles were completed at mobile and desktop widths. The preview uses ?preview=1 and keeps progress separate from the participant view.


## Final review 2026-12-09
Source review verified first acrostic ERLANGEN BAHNHOF, punched ticket BAMBERG, clock accepts analog 7:30, correct final event details. Added date refresh on return/while open, visible attempt failure status, RSVP WhatsApp fallback, local unsent state, participant guard against admin session, preview reset clears recruitment state. Existing progress keys preserved. No expiry in game. Live URLs could not be independently retrieved by this chat; prior Codex browser tests reported in this file are not a fresh verification. Firebase config still null and UID/rules placeholder: RSVP and admin not production-ready. No fresh browser or emulator test. External media remains optional but unverified. Next: configure Firebase, test real submission/admin/cross-user access, confirm Pages release on mobile/private browser; preserve a static release backup. Do not promise centralized data until tested.

## Release update
The live web app is registered in escape-10081. The default Standard Firestore database is in europe-west3 on the free tier. The participant, cross-user denial and organizer read checks passed in the Firestore emulator. Google accepted rule compilation but rejected ruleset creation with HTTP 400. Firebase Authentication still requires initial activation in the Firebase console. After activation enable anonymous and email/password sign-in, provision the organizer, align its UID in both files, deploy the rules and verify a live RSVP. The invitation offers a WhatsApp reply on transmission failure. No billing upgrade was enabled. The start stamp now uses 55% opacity.


## Production activation
Firebase Authentication is initialized. Anonymous and email/password providers are enabled, the Pages domain is authorized, and the organizer account matches the configured UID. The emulator-tested Firestore rules are released to the default database. A guest submitted a live RSVP on Pages; the organizer signed in from a separate browser context, saw the record in Mission Control, and removed the test record. The organizer can request their own password-setting email on the login form.

Start stamp enlarged and opacity raised from the campaign override of 48% to 53%. The final greeting celebrates on entering view and respects reduced motion.

Birthday interlude now waits for gift reveal. Three timed confetti volleys respect reduced motion. Sound defaults on, resumes on interaction when autoplay is blocked and remembers mute. The finale image is the official Tomb Hunter room image from https://finest-escape.de/rooms/tomb-hunter.jpg (Finest Escape).

Selecting a preview date restarts that chapter even with saved preview progress. Direct clock preview: ?preview=1&akte=3.
