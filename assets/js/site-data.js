/* ==========================================================
   Rahul Deopa — central site data
   ----------------------------------------------------------
   EDIT THIS FILE ONLY. Nothing here is duplicated elsewhere.

   1. analytics — the footer "Website analytics" panel
   ========================================================== */

window.CRAWL = window.CRAWL || {};

/* ---------------------------------------------------------
   1. ANALYTICS  (footer panel)
   ---------------------------------------------------------
   The footer shows REAL numbers or nothing at all. It never
   invents a figure and never calls a page view a "click".

   To switch it on:
     1. Create a free site at https://www.goatcounter.com
        (privacy-first, no cookies, no consent banner needed).
     2. Put your site code below — the "MYCODE" part of
        https://MYCODE.goatcounter.com
     3. Commit. Visitor counts appear within a few hours.

   Leave `code` empty and the footer panel simply stays hidden.

   Page views are a separate metric and need the authenticated
   API. The workflow in .github/workflows/analytics.yml writes
   them to assets/data/analytics.json once a month; the footer
   picks that file up automatically if it exists.
   --------------------------------------------------------- */
window.CRAWL.analytics = {
  provider: "goatcounter",
  code: "",                               // e.g. "rahuldeopa"
  dataFile: "assets/data/analytics.json"  // written by the monthly workflow
};

/* ---------------------------------------------------------
   3. SEASONAL THEME  (Independence Day)
   ---------------------------------------------------------
   Runs ONLY between `from` and `to` (inclusive, local time),
   then the site returns to normal on its own. Nothing to undo.

   To switch it off early : set enabled to false.
   To reuse it next year  : change the two dates to 2027.
   To retire it for good  : delete this block, theme.js,
                            theme-independence.css and the two
                            tags in each page's HTML.
   --------------------------------------------------------- */
window.CRAWL.theme = {
  enabled: false,          // footer art for this theme lives on the lab site only
  from: "2026-08-13",
  to:   "2026-08-16",
  badge: { date: "15 August", text: "Happy Independence Day" },
  hero: {
    line: 'Proud of <span class="n">our Nation</span>. Committed to <span class="p">our Planet</span>.',
    sub:  "Celebrating India's 80th Independence Day."
  },
  footerArt: true
};

/* ---------------------------------------------------------
   4. PAGE VISIT COUNTER  (footer strip)
   ---------------------------------------------------------
   provider "countapi"    — no account, live the moment you
                            commit. Keep the key unique to you.
   provider "goatcounter" — free account, unique visitors;
                            reuses CRAWL.analytics.code above.

   One visit is counted per browser session, so a reload does
   not inflate the number. If the count cannot be fetched the
   strip stays hidden — a made-up figure is never shown.
   --------------------------------------------------------- */
window.CRAWL.visits = {
  provider: "countapi",
  key: "rahuldeopa-iitr-wrdm-2026",
  label: "page visits"
};

/* ---------------------------------------------------------
   5. GALLERY CAPTIONS  (optional)
   ---------------------------------------------------------
   Photos never NEED a caption: drop conf-21.jpg into
   assets/images/gallery/ and it appears. If you want words
   under a photo in the full-screen viewer, add a line here
   keyed by the file name without its extension.
   --------------------------------------------------------- */
window.CRAWL.captions = {
  "conf-1":  "RASTER 2023 — Satellite Technologies for Hydro-climatological Extremes, IIT Roorkee",
  "conf-2":  "RASTER 2023 — ISRO capacity-building programme, IIT Roorkee",
  "conf-3":  "ICRC-CORDEX 2023 — Trieste, Italy",
  "conf-4":  "Poster — ICRC-CORDEX 2023, Trieste",
  "conf-5":  "Poster presentation — ICRC-CORDEX 2023, Trieste",
  "conf-6":  "Urban Flood Modelling course — BITS Pilani-Hyderabad (2024)",
  "conf-7":  "Course cohort — BITS Pilani-Hyderabad (2024)",
  "conf-8":  "Research discussion with Prof. Nigel Wright",
  "conf-9":  "Research discussion with Prof. Bruno Merz",
  "conf-10": "Research discussion with Prof. Venkatesh Merwade",
  "conf-11": "Presenting research — BITS Pilani-Hyderabad (2024)",
  "conf-12": "Best Paper Award — Young Leaders Conclave 2024, New Delhi",
  "conf-13": "Young Leaders Conclave 2024 — New Delhi",
  "conf-14": "Flood Risk Analysis training for L&T engineers — Chennai (2025)",
  "conf-15": "Flood Risk Analysis training for L&T engineers — Chennai (2025)",
  "conf-16": "IAHS 2025 — XIIth Scientific Assembly, IIT Roorkee",
  "conf-17": "Presenting HyEco at IAHS 2025 — IIT Roorkee",
  "conf-18": "ICFWR 2024 — IIT Roorkee",
  "conf-19": "EGU General Assembly 2026 — Vienna, Austria",
  "conf-20": "EGU General Assembly 2026 — Vienna, Austria",
  "conf-21": "SISC2026 group photo — 14th Annual Conference of the Italian Society for Climate Sciences, Bolzano, Italy",
  "conf-22": "AGU26 — online poster on display at the AGU Annual Meeting, San Francisco",
  "conf-23": "HYDRO 2026 International — IIT Indore",
  "conf-24": "HYDRO 2026 International — 31st International Conference on Hydraulics, Water Resources, River and Coastal Engineering, IIT Indore",
  "conf-25": "With fellow delegates — HYDRO 2026 International, IIT Indore",
  "conf-26": "Discussing the poster with delegates — HYDRO 2026, IIT Indore",
  "conf-27": "Poster discussion — HYDRO 2026, IIT Indore",
  "conf-28": "Poster presentation — HYDRO 2026 International, IIT Indore",
  "cc-1":  "With IIT Roorkee's Institute Cricket Team",
  "cc-2":  "With IIT Roorkee's Institute Cricket Team",
  "cc-3":  "Champions — Sangram 2025 Cricket, IIT Roorkee",
  "cc-4":  "Champions — Sangram 2025 Cricket, IIT Roorkee",
  "cc-5":  "Representing IIT Roorkee — Inter-IIT Sports Meet (Cricket)",
  "cc-6":  "Representing IIT Roorkee — Inter-IIT Sports Meet (Cricket)",
  "cc-7":  "Bhawan Day — flute and drum performance, IIT Roorkee",
  "cc-8":  "Bhawan Day musical performance, IIT Roorkee",
  "cc-9":  "Cultural Night — Roorkee Water Conclave (RWC) 2026",
  "cc-10": "Cultural Night — Roorkee Water Conclave (RWC) 2026",
  "cc-11": "Cultural Night — Roorkee Water Conclave (RWC) 2026",
  "cc-12": "Musical performance, IIT Roorkee",
  "cc-13": "Musical performance, IIT Roorkee",
  "cc-14": "Uttarakhand Diwas 2024 — cultural night, IIT Roorkee",
  "cc-15": "Uttarakhand Diwas 2024 — cultural performance, IIT Roorkee",
  "cc-16": "Uttarakhand Diwas 2024 — cultural performance, IIT Roorkee",
  "cc-17": "Uttarakhand Diwas 2024 — organising team, IIT Roorkee"
  /* field-1 … field-20 (Delhi floods 2023) carry no captions */
};
