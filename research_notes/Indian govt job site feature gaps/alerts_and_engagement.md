# Alert channels, user tools and engagement features of Indian govt-job sites

Scope note: research budget was small (about 14 tool calls). Many items are not verified. Play Store pages could not be fetched (404 on a guessed URL), so app data comes from third-party trackers. No review text from Play Store was obtained.

## Which channels deliver the most reach, and what do they cost or require?

### Takeaway
Among the leaders, WhatsApp Channels and Telegram are the visible reach engines: Sarkari Result shows 6.3M+ WhatsApp and 1.5M+ Telegram followers; FreeJobAlert shows 3 Lakh+ WhatsApp members. Neither site advertises email or web push. Cost to start is near zero for WhatsApp Channels, Telegram and web push; email is cheap; SMS carries DLT overhead.

### Cited Findings
- Sarkari Result home page lists Telegram 1.5M+, WhatsApp 6.3M+, Facebook 861K+, Instagram 640K+, YouTube 250K+ (as of 29 March 2026, self-reported); no email subscription or push mentioned; apps on Google Play and App Store — [sarkariresult.com](https://www.sarkariresult.com/)
- FreeJobAlert: WhatsApp channel "3 Lakhs+ members"; Telegram link (no count); app on Google Play; an email-alert mention in footer; free registration for alerts filtered by state, qualification or interest; no push mention; no share buttons or comments seen — [freejobalert.com](https://www.freejobalert.com/)
- FreeJobAlert tools: Rank Predictor, image resizer, PDF/Word converters, mock test, AI interview tool, Exam Dates and Last Date Reminder pages; hubs: Jobs by Education (10th, 8th, 12th, Diploma, ITI, B.Tech, B.Com, any graduate, any PG, with post counts), 36 state/UT pages, category pages — [freejobalert.com](https://www.freejobalert.com/)
- Sarkari Result hubs: Latest Job, Admit Card, Result, Admission, UP Scholarship, Syllabus, Answer Key, Certificate, plus agency pages (BPSC, UPSSSC, SSC, IBPS, UPSC, RPSC, DSSSB, Railways etc.); no share/comment seen — [sarkariresult.com](https://www.sarkariresult.com/)
- Telegram players named in a 2026 guide: Testbook "Sarkari Job Updates", Free Job Alert, SSC/Notification/Railway Adda247, Quick Sarkari, All Government Jobs; the guide lists no member counts and notes copied notices, expired deadlines and fake apply links as risks — [sahildubey.com](https://www.sahildubey.com/2026/08/best-telegram-channels-government-job-alerts.html)
- WhatsApp Channels guidelines: no numeric posting cap found; admins asked to avoid too many or low-quality updates; enforcement includes removal from directory, revoked invite link, admin bans — [WhatsApp channels guidelines](https://www.whatsapp.com/legal/channels-guidelines?lang=hi)
- Public WhatsApp channel pages show follower counts such as 12K, 4.6K, 39; some state they are not linked to any government organisation — [example channel](https://www.whatsapp.com/channel/0029Vakwuzb0lwgl3zGlxu0V)
- Telegram bot limit: about 30 messages per second for bulk sends; paid broadcasts up to 1000/s at 0.1 Stars per message over the free amount; groups about 20 messages per minute — [Telegram Bot FAQ](https://core.telegram.org/bots/faq)
- OneSignal: web push and email unaffected by the 2026 free-plan change; free web push limited to 10,000 subscribers per send; mobile push free tier capped at 1,000 MAU from Sept/Oct 2026; Growth from $19/mo, plus $0.004 per web push subscriber (USD; reported mainly by competitor blogs, so verify) — [Pushwoosh summary](https://www.pushwoosh.com/blog/onesignal-free-plan-changes.md), [OneSignal pricing](https://onesignal.com/pricing)
- Email: Resend free 3,000/month with 100/day cap, Pro $20 for 50,000; Brevo free tier reported inconsistently (100/month vs 300/day); SES $0.10 per 1,000 historically, new accounts from July 2026 reportedly $0.16 per 1,000 and no free tier (sources conflict) — [dupple.com](https://dupple.com/learn/best-transactional-email-services.md), [brevo.com](https://www.brevo.com/blog/amazon-ses-alternatives/)
- SMS India: DLT entity registration about Rs 5,900 (Rs 5,000 plus GST on some portals); per-SMS roughly Rs 0.10-0.30 at volume, scrubbing a few paise; vendor blog figures conflict — [SMSGatewayHub](https://crm.smsgatewayhub.com/knowledge-base/article/dlt-registration-charges-cost-breakdown-in-india), [MessageCentral](https://www.messagecentral.com/blog/a2p-sms-pricing-india)

### Inferences
- Sarkari audiences mostly follow channels (WhatsApp, Telegram) rather than hold accounts. These are broadcast-only, need no login, and sidestep the cost of building accounts. Leaders appear to have not invested in email or push, so those are open differentiators.
- For bvX (no accounts), the cheapest first step is a WhatsApp Channel plus a Telegram channel auto-posted from the DB by a bot, then anonymous web push (no login needed), then email only when accounts exist.
- WhatsApp Channel has no official posting API for general publishers that I could verify; automated posting is likely manual or via unofficial tools (not verified).
- SMS is poor value for a free site: DLT overhead and per-message cost with no revenue per user.

### Gaps
- Real engagement or click-through rates per channel: not found.
- Telegram member counts for Adda247/Testbook/FreeJobAlert: not published in sources found.
- Whether WhatsApp Channels have an API for auto-posting: not verified.
- Web push opt-in rates among Indian sarkari audiences: not found.
- Current INR pricing for web push providers: not found.

## Which tools and pages are most used and cheapest to build?

### Takeaway
Observed on the leaders: state and qualification hubs, syllabus pages, exam-dates and last-date-reminder pages, and score/rank predictors. Usage data was not found, so ranking below is judgement.

### Cited Findings
- Hubs by qualification and state with own pages exist on FreeJobAlert; syllabus and answer-key hubs on Sarkari Result (see above).
- Neither leader home page showed share buttons or comment sections (home page only; article pages not checked) — [freejobalert.com](https://www.freejobalert.com/), [sarkariresult.com](https://www.sarkariresult.com/)
- Sarkari Result offers a one-page summary per post (vacancies, dates, fees, education, age limit, notice, apply link) — [sarkariresult.com](https://www.sarkariresult.com/)

### Inferences (ranking by value versus effort, my judgement, unverified)
1. Qualification and state hub pages with own URLs: low effort (filters already exist), high SEO value, matches leader navigation.
2. Share buttons (WhatsApp share link, copy link): trivial effort; WhatsApp is the dominant sharing channel.
3. Telegram/WhatsApp channel auto-post: low effort, highest reach.
4. Last-date / closing-soon page and exam calendar: low effort since dates exist in DB.
5. Age calculator (age as on cut-off date, relaxation by category): low-medium effort, needs age-limit data per post.
6. Web push: medium effort.
7. Syllabus and exam pattern pages: content-heavy, medium.
8. Cut-off and vacancy-trend pages: need historical data, high effort but strong repeat value.
9. Salary/in-hand calculator: needs pay-matrix and DA data, medium-high.
10. Accounts, bookmarks, trackers, comments: highest effort, defer. Comments add moderation burden.

### Gaps
- Traffic or usage rankings of calculators: not found.
- Article/detail page features of leaders (share, related, comments): not checked.
- sarkariexam.com returned 403; other sites (Naukri Alert, Jagran Josh, Testbook) not examined.

## What do app reviews say users want and hate?

### Takeaway
Little reliable review data was obtained. Only isolated reports: intrusive ads and app crashes. Treat as weak evidence.

### Cited Findings
- Sarkari Result Play Store listings are fragmented: tracker shows one official-looking app at 5M+ installs; another (com.vinod.sarkarinaukri) about 1.3-1.4M installs, about 30K ratings, 4.27 stars; several look-alike apps have tiny installs — [AppBrain](https://www.appbrain.com/dev/SARKARI+RESULT/), [AppGoblin](https://appgoblin.info/apps/com.vinod.sarkarinaukri) (third-party estimates, may be dated)
- One App Store review of Sarkari Result praised content but complained of "absurd ads" on the homepage; a Jagran Josh App Store reviewer reported the app not opening while notifications still arrive — [Sarkari Result iOS](https://apps.apple.com/in/app/sarkari-result/id1051363935), [Jagran Josh iOS](https://apps.apple.com/in/app/jagranjosh/id1261768958) (single reviews, not trends)
- PIB Fact Check has warned about fake recruitment notices, websites, emails and social posts, so trust and verification matter — [Outlook Money](https://www.outlookmoney.com/news/govt-cautions-job-seekers-against-fake-recruitment-notices-and-websites)
- App listings advertise "verified from official portals" alerts; these are developer claims — [Naukri Alert iOS](https://apps.apple.com/us/app/-/id6748553839)

### Inferences
- Likely recurring themes (unverified here): ad clutter, notification spam, stale or wrong dates, fake or look-alike apps, wish for filters by qualification/state. A PWA with clean UI, source links to official notices and no ad clutter could differentiate.

### Gaps
- No Play Store review text, star ratings for individual leaders, or Reddit/Quora threads were retrieved. Needs a follow-up pass using the live Play Store pages.
