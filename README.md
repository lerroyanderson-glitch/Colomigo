# Colo-Migo
Colocation & Connectivity Advisors — a responsive, buildless marketing website for Colo-Migo.

## Contents
- `index.html`: services, approach, founder background, contact, privacy notice, and project brief.
- `assets/styles.css`: warm stone, charcoal, muted olive, and bronze; Instrument Serif + Manrope.
- `assets/site.js`: mobile navigation, accessible dialogs, copy email, and email-draft project brief.
- `scripts/check_site.py`: local HTML, asset, link, and content checks.
- `.github/workflows/check-site.yml`: automated structural and JavaScript syntax checks.

## Preview
Open `index.html` in a browser, or run `python3 -m http.server 8000` from this folder.
No dependency installation or build step is required.

## Checks
```sh
python3 scripts/check_site.py
node --check assets/site.js
```

## Publishing
This repository contains source code; a commit or pull request is not proof of deployment.

## About and editorial pages

- `/about/` is the company overview: advisory focus, mission, approach, a short qualifications explanation, and a team section. Company copy does not depend on one person's biography.
- The team section links to individual profiles. `/about/experience/` is LeRoy Anderson's existing profile, with selected accomplishments, career responsibilities, credential records, personal background, recommendations, and interests. Career material is owner supplied; the photograph and recommendation excerpts come from LinkedIn. The Google Project Management Professional Certificate links to its verified Credly record. Individual course certificates are labeled separately.
- To add a team member, add a `.team-grid` list item with their approved name, role, photograph, short introduction, and individual profile link. The responsive grid accommodates additional cards. Create their own profile with verified experience and credentials, and include its route in `scripts/check_site.py` and `sitemap.xml`. Keep unconfirmed members and placeholder people out of the published team section.
- The homepage remains focused on the advisory services. The navigation opens a dedicated About page, and the former “Why Colo-Migo?” hero button has been removed.
- Insights leads with company editorial analysis credited to Colo-Migo Staff, followed by three supporting stories. `assets/insights-sources.mjs` excludes their source URLs from the compact additional headlines, including tracking and trailing-slash variants.
- The FIELD NOTE poll answers the issue's capacity question. The separate buyer poll asks about planning priorities and provides a practical next step. Both show answer counts alongside percentages after a confirmed ballot.
- “Request the next brief” opens an email request to the Colo-Migo team. Requests and distribution are handled manually; no automated mailing service or automatic subscription is implied.

Company copy uses third-person references to “Colo-Migo” or “the Colo-Migo team.” LeRoy is described through his role and verified biography; service descriptions should not equate him with the company. Keep editorial analysis credited to “Colo-Migo Staff,” preserve attributed recommendation excerpts, and use direct action labels for visitors. Apply the same voice to JavaScript-generated text, email greetings, page descriptions, and future issues without inventing staffing levels or capabilities.
Publish the static root folder through an authorized hosting provider.
Do not change the domain's MX, SPF, DKIM, or DMARC records when connecting the website: these support Private Email.
The production domain is colomigo.com. Do not enable a custom-domain redirect before hosting is configured.

## Evergreen buyer guides

Three standalone resources under Insights complement the periodic editorial brief: `/insights/colocation-renewal-checklist/`, `/insights/data-center-relocation-checklist/`, and `/insights/colocation-quote-comparison/`. Each has a blank downloadable CSV worksheet, a table of contents, related-guide and service links, and direct Calendly booking. No form data is submitted or stored by these guides. Their shared styles are scoped in `assets/buyer-guides.css`. The Insights landing page and service pages link to them, and the sitemap and structural checker include all three routes.

## Contact behavior
All contact links address leroy@colomigo.com. The project brief opens a pre-filled message in the visitor's email app; it does not submit to a server, save data, or promise delivery.
The homepage and About page describe Colo-Migo's customer-facing sourcing process without naming its distribution relationship. They do not imply that Colo-Migo operates a provider's facilities or owns the service contract, billing, or delivery. No individual provider affiliations, client testimonials, or performance guarantees are claimed.

## External assets and privacy
Fonts load from Google Fonts. The illustrative data-center image loads from Unsplash:
https://images.unsplash.com/photo-1558494949-ef010cbdcc31
The photo is illustrative, not a facility owned or operated by Colo-Migo.
These external resources require internet access. Text remains usable with fallback fonts and a dark hero background if resources fail.
No analytics or advertising cookies are added by the source.

## Review status
Prepared from the approved warm-stone/olive industrial mockup. The original generated mockup is a design reference, not an exported image asset for this site.
Automated checks run in GitHub Actions when enabled. Responsive browser verification and hosting configuration remain to be completed before launch.

## The Colo-Migo Brief / Insights
- New `/insights/` editorial landing page, search and filters for sourced news, and a rotating 21-day industry poll.
- **Primary shared-voting implementation:** Netlify Functions + Netlify Database (Postgres). The website calls `/.netlify/functions/poll` on its own origin; no additional voting domain is needed.
- Poll cycles use UTC November 3, 2026 as the start and rotate every 21 days: Nov 3, Nov 24, Dec 15, and so on. Each issue uses a unique poll ID, so all totals start at zero and past records remain separate.
- Each browser gets a random anonymous ID (stored locally); the backend stores only a poll-scoped SHA-256 digest and the selected option. Votes are unique per browser ID and issue; changing an answer updates rather than inflating the count. Percentages are calculated from committed rows and shown only after a confirmed vote.
- The FIELD NOTE has a separate yes/no ballot for each 21-day issue. The page opens voting only when its published ID and question match the server's current Field Note poll. Issue 002's revised capacity-delivery question uses `field-1-capacity-delivery` so any ballots recorded for the earlier workload question under `field-1` stay separate.
- To review recorded totals by poll and answer in Netlify Database, query `SELECT poll_id, choice_id, COUNT(*) AS votes FROM poll_votes GROUP BY poll_id, choice_id ORDER BY poll_id, choice_id;`. The public page shows the current issue's totals and percentages after a browser votes.
- Votes are browser-scoped, **not identity-verified**. Users can vote again using another browser or clearing storage. Apply additional anti-abuse protections if polls become high-traffic. Netlify infrastructure may process IP addresses.
- **Deployment:** Netlify must have Database enabled on a qualifying credit-based plan. Netlify's managed database can be provisioned on deploy and can consume usage credits. SQL migration `netlify/database/migrations/20261104000000_create_poll_votes.sql` is automatically applied before publishing. Verify database provisioning and function response on the deploy preview before merging. See https://docs.netlify.com/build/data-and-storage/netlify-database/ for eligibility and details.
- The Cloudflare Worker implementation in `poll-api/` remains as an alternative, but Netlify's database/Function is the default.
- GitHub changes and deploy previews do not prove that the poll has been made live on `colomigo.com`.

### Editorial schedule

Keep the existing 21-day cycle. The next issue windows begin Tuesday, December 15, 2026, then Tuesday, January 5 and January 26, 2027. Each window starts at 00:00 UTC, which is 5 p.m. Denver time on the preceding Monday for these dates.

- **Thursday before rollover:** Draft the lead and Field Note, choose three featured stories and the Source Desk links, and check publisher dates, attribution, and any linked media. Update `insights/feed.json` and the saved Source Desk cards in `insights/index.html` together.
- **Monday before rollover:** Recheck links and any time-sensitive claims. Update the issue label, date range, Field Note poll ID, question, and closing time together. Review the deploy preview and run a read-only poll check. Send the draft for approval before release.
- **At rollover after approval:** Release the reviewed issue and confirm the live article links and poll match. If the editorial release is delayed, the last reviewed issue keeps its label and its Field Note voting closes on schedule. The broader buyer poll continues to rotate independently.
- The existing GitHub Actions job checks for supplemental RSS headlines on Tuesdays at 14:13 UTC and refreshes the JSON only when at least 21 days have passed since its last update. It does not update the featured stories, saved fallback, editorial copy, or Field Note.

## Validation
```sh
python3 scripts/check_site.py
python3 scripts/check_insights.py
node --check assets/insights.js
node --test poll-api/test/*.test.mjs
npm run build
```
