# Build 4: Test.py (Choose Domain Evals or User Replays)

Optional working notes. Publish your required build log on `docs/index.html`; no separate journal submission is required.

**Build due:** Monday, Nov 30, 2026 at 12:00 PM (Noon)

---

## 1. What you made
- **PRs / Commits shipped:** 
- **Product Page URL / local demo evidence:** 
- **Summary of what works now:** 

## 2. Evidence from your chosen track
- **Track A — Domain quality:** 3–4 rubric rules, 10 cases (5 normal, 3 messy, 2 adversarial), before/after results, and one outside target-user review.
- **Track B — User friction:** 3–5 outside users, uncoached attempts and replay findings, fixes to the top three friction points, and before/after evidence.
- **What the evidence changed in PRD v4:** 

## 3. What the agent did
- **Agent(s) & Model(s) used:** 
- **How you briefed/directed it (key prompts or `AGENTS.md` updates):** 
- **Where you had to step in, edit by hand, or reset context:** 

## 4. What didn't work
- **Bugs, agent loops, or broken assumptions:** 
- **How you diagnosed and fixed (or rolled back) them:** 

## 5. What it cost
- **Agent / Token spend this week:** `$___`
- **Hosting / API runtime spend this week:** `$___`
- **Your hours spent this week:** 4 hours (1 hour November 28 + 3 hours November 29).
- **Total Build 4 spending:** $7 ($2 November 28 + $5 November 29); category unspecified.
- **Cumulative project spend to date:** $64.
- **Cumulative recorded project time:** 14 hours 20 minutes.

## 6. Pod Critique Sign-off
- **Tested by podmate(s):** 
- **Key feedback to address next:**


---

**Entry:** November 28, 2026 (New York time) — Track B test plan

**Status at November 28 planning:** Outside testing was planned.  November 29 confirmed outcomes are recorded below.

- **Chosen track:** Build 4, Track B — User experience.
- **Participants and date:** Tomorrow, November 29, 2026, I plan to test with 3–5 people outside class.  Each person will attempt the task without coaching.
- **Outside testers completed at planning:** 0.  Confirmed November 29: 3 completed the full guest flow without coaching.
- **Builder observation to watch tomorrow:** I initially tried to sign in before continuing as a guest.  I will watch whether outside testers also try signing in or hesitate before using guest mode.  This is my own observation, not an outside-tester finding or a confirmed usability problem.
- **Starting point:** The public [Product Page](https://building-with-ai-f26.github.io/jsd10030-utilityApp/), rather than a direct calculator link.
- **Task I will give each person:** “Split an $80 dinner subtotal with $8 tax and a 20% tip evenly between two people.  Save the bill to a trip, refresh the page, and reopen the saved bill.”
- **Expected result for my review:** $16 tip, $104 total and $52 per person.  The reopened bill should retain that exact split.  I will not give participants these answers or instructions on which buttons to use.
- **Evidence plan:** I will review their PostHog replays to identify the three biggest points of confusion, including finding the calculator, calculating, saving and reopening.  I will record observed behavior separately from my interpretation, note any missing replay evidence, and preserve privacy masking.  Findings will guide the three priority fixes and before/after evidence for PRD v4; no findings or fixes are claimed yet.

**Findings:**

**Actual hours:** 1 hour on November 28, 2026.  Build 4 total so far: 1 hour.

**Actual spending:** $2 on November 28, 2026.  Build 4 total so far: $2.  Spending category unspecified.


### November 28 builder rehearsal — observed results

- I saved the $104 bill as a guest, refreshed, reopened it and confirmed $52 per diner.
- PostHog showed `calculation_succeeded`, `result_saved` and `saved_details_opened`.
- I opened the replay and saw a tap indicator and masked text.
- This was my own rehearsal, not an outside-user test.  Outside testers completed: 0.  Tomorrow’s outside testing remains planned.


### November 29 — Simran feedback and review build

Simran reported that she wanted the starting values, such as 0.00, to clear when she tapped a tipping field. In the review build, the example disappears on focus and the first digit goes into an empty field. A value the user already typed stays available for editing. In my browser checks, an $80 subtotal plus $8 tax and a 20% tip still split to $52 per person. Simran’s feedback is recorded here as a reported observation. A follow-up from Simran and a matched PostHog replay are still pending.

The browser checks above are reported in the supplied update note; they were not rerun by Codex during patch application.  I chose the catalog icon layout as my own product decision, not as a request from Simran.  This note does not change the outside-tester count, actual hours or spending.

### November 29 · Travel Tipping in landscape

Aman reported that it was hard to follow the bill form and results in two columns in landscape. He suggested independently scrolling panels or a single form with paired inputs and results at the end. I chose the single form so a diner can read down the page from the bill to their share.

Before the change, the result panel sat beside the inputs on an 844 × 390 viewport. In the review build, subtotal and charges share a row, followed by tip and diner count. On narrow phones the fields stack. A valid calculation moves focus to the result heading. Browser checks at six viewport sizes reproduced a $104 total and $52 per diner, and a $30/$50 by-person split yielded $39/$65 after tax and tip.

Source: Aman’s reported feedback. The layout checks above are builder checks. Aman’s uncoached guest-flow completion is now confirmed.  A matching landscape PostHog replay and his follow-up on the revision remain unverified.

### November 29 · On-demand information in Travel Tipping

Mandy sent two annotated mobile screenshots. She said the description text made the app feel cumbersome and suggested an information icon to the right of each heading. She marked “Save here or across devices” and “Restaurant guidance.”

The review build puts an information button beside each of those headings. One opens the explanation of guest and account storage. The other opens the selected destination’s tipping guidance, source link, and review date. On a 390 × 844 browser viewport, the bill subtotal appeared 430 CSS pixels higher than in the preceding landscape-layout build.

In browser checks, both panels opened by tap and keyboard and closed with Close, Escape, or a tap outside. Changing the destination from the US to France updated the guidance and source. The $104 bill still split to $52 per diner. These checks were run by the builder. Mandy provided the screenshots and feedback. The likely corresponding public-app replay is documented below. Mandy’s screenshots identify the descriptions she wanted to shorten.

### November 29 · Hong Kong bills and Mandy’s device feedback

Mandy reported that the published app worked on an Android tablet and in Firefox. Her screenshots show the result area and the target-currency menu. She pointed out that she could select HKD for the conversion estimate but could not choose Hong Kong or enter an HKD bill in the initial form. This is a second finding from Mandy. The screenshots do not establish that she saved or reopened a bill.

The revised Travel Tipping form offers Hong Kong under Destination and HKD under Bill currency. A traveler can choose them independently. The guidance links to the Hong Kong Tourism Board’s [Dining Charges section](https://www.discoverhongkong.com/eng/travel-guide/traveller-essentials.html). It asks diners to check the receipt for the service charge before adding more.

In builder checks at phone and tablet sizes, an HKD 800 subtotal plus HKD 80 in service charges split to HKD 440 each for two diners with zero additional tip. After a refresh the saved guest trip still showed HKD. The conversion check used a test rate. A follow-up from Mandy on the revised form remains open.

Replay review on November 29: The selected 1 minute 38 second public-app recording has the same anonymous visitor ID as the 12:15:19 p.m. New York pageview from Firefox on Android. The timing and device are consistent with Mandy’s messages. The masked replay shows the guidance card, bill fields, and results area coming into view. Mandy’s own screenshot shows the open target-currency list with HKD. The recording does not establish which option she selected, whether she saved a bill, or whether she received coaching.  My later confirmation establishes that all three testers completed saving and reopening without coaching; those facts are not inferred from this recording.

### November 29 · Phone check of Hong Kong bill entry and euro conversion

The builder’s phone screenshots show Hong Kong selected as the destination, HKD as the bill currency, and the restaurant guidance collapsed behind its information button. An HKD 100.00 subtotal, HKD 8.00 in charges and an HKD 20.00 tip produced HKD 128.00 total and HKD 64.00 for each of two diners. Selecting Trip 1 enabled the save button. Saving and reopening this bill on the phone still need verification.

The private preview displayed an exchange-service error when the builder selected EUR and tapped Convert total. On November 29 the deployed Render endpoint returned HTTP 403 for the private preview origin and HTTP 200 for the class site origin on the same EUR/HKD quote request. The deployed service returned a reference rate of 8.599 HKD per EUR. Only the currency pair was sent.

A local backend revision adds an optional exact preview origin. The new regression test reproduced the original 403 and passed after the fix. The revised backend accepted the preview origin locally and retrieved a real provider quote. The local conversion produced EUR 14.89 for the HKD 128.00 bill. All 163 tests and the production build passed. Deployment to Render and a successful conversion from the hosted preview on the phone are pending. This was a builder check. Mandy’s follow-up on the revision remains open.

**Bundle evidence provenance:** The browser, phone and replay observations above are reports supplied with this update, not fresh browser checks performed by Codex during the Mac installation.  Fresh automated and local HTTP results are recorded separately below.  Existing tester counts, actual hours and spending are preserved.

**Fresh Mac installation checks (November 29):** Codex ran 163 passing tests, the production build and whitespace checks.  A separate patched local backend on port 3002 returned HTTP 200 and matching CORS headers for the class and preview origins on EUR/HKD, with rate 8.599 dated November 29; an unrelated origin returned HTTP 403.  Automated fresh-store loading retained HKD 880 total and HKD 440 per diner, and a real local backend conversion returned EUR 14.89 for HKD 128.  The local HTML offers Hong Kong and HKD.  Fresh browser save/refresh/reopen, information-panel interaction, layout and phone conversion checks remain pending; automated in-memory storage checks are not a browser refresh.  GitHub Pages and Render were not changed.

### November 29 · Guest test outcomes

Jiwan confirmed that Simran, Aman and Mandy were all outside the class and completed the full guest flow without coaching. They found it easy to finish. Nobody got stuck or signed up. Convert total was used infrequently. No exact usage count was provided.

For PRD v4, keep guest calculation, splitting and saving available from the main flow. Keep conversion optional after the result. The three usability changes address entering amounts, reading the form in landscape and the amount of explanatory text. A separate observation led to Hong Kong destination and HKD bill entry support.

Jiwan reported the completion count and confirmed how the sessions were run. One masked mobile replay has been reviewed. Two replay reviews remain open. The builder’s Mac screenshot shows the reopened HKD 128 bill with HKD 64 per diner.

I spent 1 hour and $2 on Saturday, November 28, and 3 hours and $5 on Sunday, November 29, 2026.  Build 4 totals are 4 hours and $7, counting Saturday once.  Cumulative recorded project totals are 14 hours 20 minutes and $64.  The Build 4 spending category remains unspecified.

### November 29 · PostHog replay notes and tester feedback

**Guidance and Hong Kong bills.** The shared frames show the same 1 minute 38 second public mobile recording selected. The form shows two selectors above a large guidance card. Other frames show the bill fields and the result area below the green calculation button. The field text and amounts are masked. The session timing and Firefox-on-Android pageview are consistent with the tester’s messages. In her own screenshots, she circled the long descriptions and showed HKD in the conversion menu. She asked for help text on demand and a way to enter the original bill in HKD. The revised form has an information button and supports Hong Kong and HKD at entry.

**Numeric entry.** One tester wanted example values such as 0.00 to clear when she tapped a field. Her feedback led to hiding the example on focus while preserving anything she had typed. We have her feedback and a builder check of the fix. A recording showing her interaction has yet to be identified.

**Landscape layout.** One tester found it hard to follow the form and the result in separate columns. He suggested either independent scrolling or paired fields with the result at the end. The revised screen uses one scrolling form with paired inputs and the result below. A recording showing his landscape interaction has yet to be identified.

**Group outcome.** All three testers were outside class and completed the guest workflow without coaching, including saving and reopening a bill. Nobody got stuck or signed up. Convert total saw little use. These are my observations from testing. The shared replay frames do not establish a per-tester conversion count or show each save and reopen.


### November 29 · GitHub Pages release preparation

Codex ran 163 passing tests and built the real Pages output using the existing Render backend and public Supabase configuration; no environment values were printed.  Render health and USD/EUR rates returned HTTP 200 with the Pages origin allowed.  Generated asset paths, the catalog entry and exclusion of the local privacy checker passed inspection.  The generated Product Page’s calculator link target returned HTTP 200 with HKD calculator HTML, and isolated headless Chrome decoded the combined evidence image at 3263 × 2447.

The automated browser navigation check was blocked: after the scripted Open calculator action, the local browser remained at the preview root rather than reaching the calculator.  The cause is unconfirmed; this is not established as a production app defect.  I still need to check the Product Page link interactively and calculate HKD 100 + 8 charges + 20% tip, explicitly save, refresh and reopen HKD 128 with HKD 64 per diner in the generated preview.  Earlier reported guest checks remain historical evidence, not a pass for this generated build.  The PDF-export bundle-size warning remains.  No push, deployment or submission was performed, and no additional hours or spending were recorded.


### November 29 · Static Pages preview navigation fix verified

The supplied patch fixed the earlier preview blocker: analytics rewrote the calculator link to / on every localhost Product Page, including a static Pages preview.  It now rewrites that link only when the Vite development client is present.  The regression test covers both static preview and Vite links.  Codex ran 164 passing tests and rebuilt the Pages app with the existing production configuration; environment values were not printed.

In an isolated headless Chrome browser at http://127.0.0.1:5175/jsd10030-utilityApp/, Codex clicked Open calculator from the generated Product Page and reached /jsd10030-utilityApp/app/.  The combined evidence image decoded at 3263 × 2447.  As a guest, the check selected Hong Kong and HKD, entered subtotal 100, charges 8, tip 20% and 2 diners, then saved to a new test trip.  After a completed browser refresh, it selected that exact trip and opened the saved bill: HKD 128.00 total and HKD 64.00 for each diner.  This fresh generated-output check passed and resolves the prior local navigation and guest-refresh verification blocker.  It used an isolated browser profile and did not alter my existing browser trips.

Whitespace checks passed.  The existing PDF-export chunk-size warning remains.  Hosted release checks, the preview-origin Render deployment, the phone conversion retest and the two outstanding tester replay reviews remain pending.  No push or deployment was performed; recorded hours and costs are unchanged.
