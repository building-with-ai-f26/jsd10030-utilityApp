# Utility Suite sponsor memo

**To** NYU Stern course sponsor · **From** Jiwanjot Dhaliwal · **Date** December 13, 2026

## Continue with an iOS and Android launch

I built [Utility Suite](https://building-with-ai-f26.github.io/jsd10030-utilityApp/app/catalog/) because I wanted a mortgage estimate without giving a website my email.  The suite now has 55 tools.  The guest tests and low running costs justify a small launch.  I’ll package and publish the app on the App Store and Google Play.  I’m asking for help with marketing and adoption.

## Why start with Travel Tipping?

A classmate used [Travel Tipping](https://building-with-ai-f26.github.io/jsd10030-utilityApp/app/) to split a $128 check by what each person ordered.  She saved the $38.40 and $89.60 split and reopened it after refreshing.  All three [guest testers](https://building-with-ai-f26.github.io/jsd10030-utilityApp/#build-4) completed the task without coaching.  When one found the side-by-side layout confusing, I moved the result below the inputs.

From November 7 through December 12, PostHog recorded 33 visitors and 50 sessions on the public tipping app.  In 9 of the 12 sessions where visitors calculated a split, they also saved and reopened a bill.  Only 3 visitors calculated on multiple days.  Those counts include my own tests, so I still need to find out whether travelers come back for the next meal.

## What it costs

| Item | Cost | Basis |
| --- | --- | --- |
| [Builds 1–5](https://building-with-ai-f26.github.io/jsd10030-utilityApp/#build-5) | $114 and 20 hr 20 min | $27 in Codex credits and $87 in other recorded expenses.  I excluded my existing ChatGPT Pro subscription. |
| Fixed store fees | $124 in year one | For new accounts, [Apple](https://developer.apple.com/programs/enroll/) costs $99 per year and [Google Play](https://support.google.com/googleplay/android-developer/answer/6112435?hl=en) costs $25 once. |
| First 90 days | $0 beyond store fees | I’ll use the free tiers of GitHub Pages, Render, Supabase and PostHog.  I plan to skip ads, a domain and new subscriptions. |
| Per bill split | $0 in API fees | The phone does the math without an AI call.  [Frankfurter](https://frankfurter.dev/) supplies optional exchange rates for free. |

## How I handled a failed currency conversion

On December 5, the app rejected a rate dated December 6.  I added a second lookup for the current date and verified the live conversion the next day.  Travelers can still split and save bills if the lookup fails.

## Two introductions and a 30-day test

Could you introduce me to a **consumer app marketer** through Stern’s Graduate Marketing Association and a **student trip organizer**?  I’d like 30 minutes with the marketer to decide whether the store listing should lead with “55 tools in one app” or “Split dinner by what you ordered.”  I’d ask the organizer to recruit 20 travelers.

Travelers can start on the web while I test on iPhone and Android, sign both builds and submit them for review.  I’ll follow up after two weeks.  If **at least 10 of the 20** split a real bill and **at least 5 of them** split another on a different day, I’ll recruit a second group.  Otherwise, I’ll ask what kept people from returning.
