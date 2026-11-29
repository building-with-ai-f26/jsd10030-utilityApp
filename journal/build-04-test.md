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
- **Your hours spent this week:** `___ hrs`
- **Cumulative project spend to date:** `$___`

## 6. Pod Critique Sign-off
- **Tested by podmate(s):** 
- **Key feedback to address next:**


---

**Entry:** November 28, 2026 (New York time) — Track B test plan

**Status:** Planned; testing has not been completed.

- **Chosen track:** Build 4, Track B — User experience.
- **Participants and date:** Tomorrow, November 29, 2026, I plan to test with 3–5 people outside class.  Each person will attempt the task without coaching.
- **Outside testers completed:** 0.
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
