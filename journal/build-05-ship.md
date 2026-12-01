# Build 5: Ship.installer (Live Product & 2-Minute Video)

Optional working notes. Publish your required build log on `docs/index.html`; no separate journal submission is required.

**Build due:** Monday, Dec 7, 2026 at 12:00 PM (Noon)

---

## 1. What you made
- **PRs / Commits shipped:** 
- **Live URL / Demo link:** 
- **Summary of what works now:** 

## 2. Metacognition ("Learn with AI"): Security, Cost & Reliability Pre-Mortem
- **3 realistic failure/attack modes uncovered in your Socratic pre-mortem (and the exact files where they lived):**
  1. 
  2. 
  3. 
- **Guardrails you shipped before Demo Day and your 2-minute rollback plan:** 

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

## December 1 release candidate checks

Based on the published commit `57087f0`. This entry records local candidate testing.

- Credit Card Payoff identifies any strategy that still has a balance at the 100-year projection limit. Debt Payoff shows 108 years and 4 months for 1,300 paid at 1 per month with zero interest. The CSV includes the final payment.
- Rent vs Buy stops mortgage payments at maturity and continues property costs for the rest of the hold. Time Zone uses the selected city for its date. Pomodoro retains the remaining time across pause and resume. Ideal Weight shows the range of its three formula estimates.
- Both currency screens retry one transient failure. The rates API reuses validated, dated quotes for up to 15 minutes or until midnight UTC. Concurrent requests for a pair share one provider lookup.
- All 242 automated tests passed. Both the production build and the Pages build completed. In the built catalog, all 55 tools passed the sampled scenarios. Chromium passed 186 checks including 54 guest save-and-reopen checks and 21 file downloads. WebKit passed 165 core and guest checks, with silent timer tests. The original Travel Tipping guest bill also reopened correctly.
- A candidate browser request with only the currency pair reached the local rates backend and Frankfurter returned HTTP 200 on December 1. A second calculation reused the same dated quote. Observed end-to-end times were 7.9 seconds and 0.05 seconds in that environment.
- The next release check is a real cold start on Render, followed by sign-in, sign-out and saved-history checks on the deployed candidate. Physical iOS and Android testing is pending.
