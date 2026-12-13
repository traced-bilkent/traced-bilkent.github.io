# TRACED project website

Public website of TRACED (Turkish Retrieval-Augmented Claim Evaluation and Detection), a CS491/CS492 senior design project at Bilkent University. GitHub Pages serves the `main` branch of this repository.

## Files

- `index.html`: the page
- `styles.css`: all styles
- `motion.js`: the scroll-driven stage at the top and the smaller scroll effects below it; no libraries, no build step
- `404.html`: page shown for a wrong address
- `assets/`: a screen recording of the analyst workspace, taken on the synthetic scenario
- `reports/`: public copies of the course reports
- `CNAME`: the custom domain, if one is set (GitHub writes this file)

To preview a change, open `index.html` in a browser.

## How the stage works

The first section is 720 screens tall with one pinned screen inside it. `motion.js` holds the 267 invented posts of the prototype's built-in scenario `syn_quake_replay_01` (posting time, claim, kind, parent post) and draws them on a canvas. Scrolling moves the replay clock and rearranges the same dots: a radial trace in which time runs outward, one cluster per claim, a timeline per claim ranked with the product's own formula (`backend/app/spread.py`), and one claim with its dated evidence and the labels the prototype returned at 08:30, 11:10 and 14:00.

With reduced motion switched on in the operating system, or without JavaScript, nothing is pinned or hidden and the page reads as a plain document.

If the scenario in the main repository changes, export the posts again and replace the `P` array at the top of `motion.js`.

## Rules for this repository

This repository is public. The rules of the main repository apply here too:

- No student IDs or e-mail addresses. Report PDFs go here only as the redacted public copy.
- No dataset text, real posts, handles or keys. Screenshots and recordings come from the synthetic scenario only. Evidence pages of the earthquake replay show FCTR text and must not be published.
- Keep the copy short: one heading and at most one sentence per screen.

## Adding a report

1. Copy the redacted PDF into `reports/`.
2. Add a row to the "Reports and code" list in `index.html`.
