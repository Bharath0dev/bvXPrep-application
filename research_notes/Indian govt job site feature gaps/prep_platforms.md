# Indian exam-prep platforms that also publish government job alerts

Scope/limits: ~13 tool calls, public pages and search snippets only; no logins. Jagran Josh pages could not be fetched; Careers360 only partly read; Adda247 notification page redirect not completed; BYJU'S Exam Prep/Gradeup current status not found. Prices are as reported by third parties and are unverified unless stated as seen on the page.

## Q1. What is table stakes vs differentiating in the practice/prep feature set?

### Takeaway
Every major platform pairs a free notification/news layer with exam-specific hub pages (syllabus, pattern, cut-off, previous papers, mock test links). Differentiators are the depth of paid test series, live coaching, and the app/alert channels. Daily quiz/current affairs is common but was not found on every site.

### Cited Findings
- Testbook's SSC CGL page (observed) carries: overview table, notification PDF, vacancy, important dates, syllabus/cut-off/previous-paper links, test series cards, free quizzes (Polity, Science, Sports, Computer, Sentence Improvement), current-affairs pack, admit card/answer key links, a "Report An Error" button, and Refer & Earn in nav. Syllabus and cut-off were links to sub-pages, not inline content — [Testbook SSC CGL](https://testbook.com/ssc-cgl-exam)
- Testbook test series cards on that page: SSC CGL Mock Test Series 2026 (2,904 tests, 51 free); Current Affairs 2026 Mega Pack (541 tests, 99 free); PYP series with 2-3 free tests each — [Testbook SSC CGL](https://testbook.com/ssc-cgl-exam)
- Adda247 /jobs hub (observed) is organised as Latest Govt Jobs, Sarkari Exams, Banking, Admit Cards, with Exam Calendar (SSC, IBPS 2026), "Syllabus & Papers" in nav, "Trending/Recent Posts" listing notifications, admit cards, answer keys, cut-offs and syllabi each as its own page — [Adda247 Jobs](https://www.adda247.com/jobs/)
- Adda247 hub had no daily quiz section on that page; current affairs was only a link to a separate site under "Our Other Websites" — [Adda247 Jobs](https://www.adda247.com/jobs/)
- Oliveboard home (observed) lists per-exam links: notification, apply online, exam date, admit card, result, cut-off; plus free resources (mocks, previous papers, syllabus, eligibility, salary), study notes, "AI-driven" mocks and personalised study plans; no current-affairs mention on that page — [Oliveboard](https://www.oliveboard.in/)
- Careers360 exams section (partly read) lists government exams (NDA, CDS, SBI PO, IBPS, SSC, RRB, CTET) and a "Sarkari Result" link; exam pages offer Application, Pattern, Admit Card, Answer Key; sort by application/exam/result date; promotes online test series and free e-books. It is college/entrance-oriented more than job-alert oriented — [Careers360 Exams](https://www.careers360.com/exams)
- Jagran Josh runs two apps: a "Current Affairs & GK" app (daily current affairs EN/HI, GK quizzes, govt jobs; listing claims 5M+ installs, per a third-party APK site) and a jobs-focused "JagranJosh" app with a "hot jobs of the day" feature; also WhatsApp channels appear. No official Telegram channel was found — [apkcombo listing](https://apkcombo.com/current-affairs-gk-app-2025/com.josh.jagran.android.activity/), [App Store JagranJosh](https://apps.apple.com/in/app/jagranjosh/id1261768958)
- BYJU'S acquired Gradeup in 2021 and rebranded it BYJU'S Exam Prep — [Zee Business](https://zeebiz.com/education/news-byjus-acquires-gradeup-to-strengthen-exam-prep-vertical-164740). No 2025-26 status found.

### Inferences
- Table stakes for a notification site that wants a "prep" tag: per-exam hub with syllabus, pattern, previous papers, cut-offs as separate indexable pages; free daily quiz/current affairs; a small free tier of mock tests; an app or alert channel.
- Differentiators: large test-series catalogues with analytics, live classes, personalised plans, "error report" crowdsourcing, referrals.
- A bvX MVP can realistically ship syllabus + pattern per notification and a free topic quiz; mock-test volume is not replicable early.

### Gaps
- Did not verify which platforms offer daily vocabulary specifically (no page evidence found).
- Careers360/Shiksha "sarkari" depth not verified.

## Q2. What is gated behind login or payment vs free to draw traffic?

### Takeaway
Notification, result, admit card, syllabus and pattern pages are free and indexable (traffic bait). Mock tests are freemium (a small free subset); live classes, full test series and coaching are paid. Login appears at PDF downloads and test starts.

### Cited Findings
- Testbook: "Get started for free"; 51 of 2,904 CGL mocks free; paid Super Pass Live with a trial ("Start 2 Days Trial | ₹1", then ₹599 for 90 days, recurring) seen on the page; login prompts behind PDF download links — [Testbook SSC CGL](https://testbook.com/ssc-cgl-exam)
- Third-party reviewers report Super Pass Live at ₹299/31d, ₹649/91d, ₹1,999/366d, trial terms varying (₹1/2d vs ₹5/5d) and prior Pass/Pass Pro/Pro Max/Elite merged into one Testbook Pass. Unverified by me, prices change with promotions — [Testbook super pass / search results](https://testbook.com/super-pass-live-coaching), [Testbook blog](https://testbook.com/blog/testbook-launches-super-pass-live-coaching-for-300-competitive-govt-examinations/)
- Adda247: header promo "Free Study Materials, Mocks"; Mahapacks, live classes, video courses, ebooks and books shown as product links; prices not stated on hub page; job listings free to read — [Adda247 Jobs](https://www.adda247.com/jobs/)
- Oliveboard: "100+ Free Mock Tests", free live tests for SSC CGL/Banking/Railway/CAT, 400+ free ebooks via app; paid state not specified on the page; "Start Free Trial" CTA — [Oliveboard](https://www.oliveboard.in/)

### Inferences
- Pattern: free = information + sampler; paid = volume, live, analytics. Login gate placed at the moment of intent (start test, download PDF).
- For bvX: keep reading free; gate saving (bookmarks, progress, alerts) behind a free account rather than payment.

### Gaps
- Actual current paid prices for Adda247 and Oliveboard not seen.
- Whether previous-year PDFs require login on each site not verified beyond Testbook.

## Q3. How are notifications connected to prep content, and which links drive engagement?

### Takeaway
Notification pages cross-link outward to syllabus, pattern, cut-off, PYPs and a test series/pass; prep content links back to notifications. Engagement data (which links convert) is not published; only structure was observed.

### Cited Findings
- Testbook notification/exam page embeds test-series cards and a paid-pass CTA beside the "Apply Now" link to the official site (ssc.gov.in) — [Testbook SSC CGL](https://testbook.com/ssc-cgl-exam)
- Adda247 hub places "Maha Pack" banners for Bank/SSC CGL/Railway, plus exam-kit pages (SBI PO, SSC JE, RBI Grade B) alongside notification listings — [Adda247 Jobs](https://www.adda247.com/jobs/)
- Adda247 and Oliveboard publish notification, admit card, answer key, cut-off and syllabus as separate articles (SEO long tail) — [Adda247 Jobs](https://www.adda247.com/jobs/), [Oliveboard](https://www.oliveboard.in/)
- Adda247 popup: "Get Govt Job Updates First! Get Instant Alerts" driving app download; footer Google Play badge, Telegram and WhatsApp channels — [Adda247 Jobs](https://www.adda247.com/jobs/)

### Inferences
- Likely high-intent links are admit card, result, cut-off and answer key (peak-time traffic spikes), which then hand off to a pass/test-series CTA; this is inference, no conversion data seen.

### Gaps
- No public data on click-through or conversion per link type.
- Adda247 individual notification page (e.g. SSC CGL) not fetched.

## Q4. Legal/copyright issues for publishing previous-year questions

### Takeaway
Indian courts treat exam question papers as original literary works; commercial publication of full past papers (especially with solutions) has been held infringing, and ownership is fact-specific. Telegram-based sharing of paid prep material is actively litigated. bvX should seek permission/licence, or use own original questions and PYP "pattern-based" items.

### Cited Findings
- Question papers held "original literary works" in Agarwala Publishing House (Allahabad HC 1966), Jagdish Prasad Gupta (Patna HC 1965), Rupendra Kashyap (Delhi HC 1993/1996), Cambridge Univ. Press v. B.D. Bhandari (Delhi HC 2011); modicum of creativity per Eastern Book Co. v. D.B. Modak — [CaseMine](https://www.casemine.com/in/column/copyright-in-examination-question-papers-in-india/view)
- Ownership: paper-setter first owner (s.17), employer if employee (s.17(c)), public undertakings (s.17(d); CBSE in Rupendra Kashyap), or by written assignment (s.18; ICAI requires assignment); "copyright reserved" notice alone insufficient; board regulations declaring vesting held invalid in Agarwala — [CaseMine](https://www.casemine.com/in/column/copyright-in-examination-question-papers-in-india/view)
- Per the same article, commercially publishing full past papers with solutions is unlikely to be fair dealing, and the court rejected a public-interest defence in Rupendra Kashyap (1996) — [CaseMine](https://www.casemine.com/in/column/copyright-in-examination-question-papers-in-india/view)
- Delhi HC (Aug 2022) ordered Telegram to disclose operator details of channels sharing KD Campus/Neetu Singh paid material; Telegram disclosed admin names, phones, IPs in Nov 2022; channel takedowns were whack-a-mole — [TechCrunch](https://techcrunch.com/2022/09/01/indian-court-orders-telegram-disclose-channel-details-violating-copyright-law), [Business Standard](https://business-standard.com/article/current-affairs/telegram-discloses-copyright-infringing-materials-to-delhi-hc-122120101023_1.html)
- June 2026: government temporarily blocked Telegram over NEET-UG leak channels; Delhi HC upheld it on 19 June 2026; later status not confirmed — [Al Jazeera](https://www.aljazeera.com/news/2026/6/19/indian-court-rejects-appeal-over-ban-on-telegram-app)

### Inferences
- Where the conducting body is a government undertaking, it likely owns copyright; the RTI/public-domain angle was not covered by sources. Official notifications and syllabi are a different matter (facts, but PDF text copyright may still apply) and weren't analysed.
- Lower-risk options for bvX: link to official PDFs rather than rehost, write original questions, and add a takedown/contact process. This is not legal advice; consult an IP lawyer.
- Community/Telegram features carry moderation risk for user-uploaded paid material.

### Gaps
- No source on whether any conducting body (SSC, IBPS, RRB, UPSC) has sent notices to aggregators or publishes papers under an open licence; no evidence about Section 52(1) clauses on exam papers (copyright.gov.in fetch failed on a certificate error).
- Case-summary source is a secondary article; full judgments not read.

## Q5 (added). Apps, channels, accounts, retention, monetization

### Takeaway
Apps and Telegram/WhatsApp channels are the main distribution and retention channels; revenue comes mostly from paid courses/passes, and the sector is loss-making.

### Cited Findings
- Testbook app: ~42.4M installs/813.9K ratings, 3.87 (AppGoblin) vs 50M+ tier, 3.9 (AppBrain); per-exam sub-apps exist (e.g. MP Patwari, UPSSSC PET) — [AppGoblin](https://appgoblin.info/apps/com.testbook.tbapp), [AppBrain](https://www.appbrain.com/dev/Testbook+Exam+Apps/)
- Oliveboard page cites "10M+" downloads and 4.5ish rating; links Facebook, Instagram, X, YouTube, no Telegram seen — [Oliveboard](https://www.oliveboard.in/)
- Adda247 FY25 operating revenue about Rs 217 crore, net loss ~Rs 103.6 crore (flat); FY24 reported Rs 243.39 crore (filings vs company figures differ); paid users ~1M (May 2024 claim); marketing ~4% of revenue (FY24 claim); acquired PrepInsta and Ekagrata Eduserv — [Inc42](https://inc42.com/?p=532454), [Indian Startup Times](https://www.indianstartuptimes.com/startup-deep-dive/adda247-deep-dive/), [YourStory](https://yourstory.com/2024/05/adda247-reports-near-2x-growth-fy24-government-exam-prep-edtech)
- Testbook FY24 revenue Rs 136.7 crore (+140%), net loss Rs 84.9 crore; no FY25 found; Testbook is owned by Classplus — [Indian Startup Times](https://www.indianstartuptimes.com/startup-deep-dive/testbook-deep-dive/)
- Adda247 laid off 20% workforce ahead of IPO plan — [Inc42](https://inc42.com/buzz/adda247-lays-off-20-workforce-ahead-of-ipo/)
- Third-party Telegram quiz channels and GovJobAdda-style sites compete on free daily quizzes — [search result](https://t.me/s/currentaffairs_Quizz/4353)

### Inferences
- Retention mechanics seen: app alerts, referral, trials at Re 1-5, free daily quizzes, per-exam sub-apps. Account creation is pushed at test start/PDF download.
- Paid conversion needs a large free funnel; bvX's notification traffic is the funnel, but monetization may come first via ads/affiliate or a later pass.

### Gaps
- Progress tracking, community forums, and Testbook/Oliveboard Telegram groups not verified from public pages.
- Ad revenue split for Jagran Josh not found.
