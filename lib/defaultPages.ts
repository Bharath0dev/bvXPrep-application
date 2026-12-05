// Built-in text for the editable static pages. A page uses this until an admin saves their own version.
// Placeholders: {{SITE_NAME}} and {{CONTACT_EMAIL}}.
export type DefaultPage = { title: string; description: string; showDate: boolean; updated: string; body: string };

export const PAGE_SLUGS = ["about", "how-we-verify", "terms", "privacy", "disclaimer", "contact"] as const;
export type PageSlug = (typeof PAGE_SLUGS)[number];

export const isPageSlug = (s: string): s is PageSlug => (PAGE_SLUGS as readonly string[]).includes(s);

export const DEFAULT_PAGES: Record<PageSlug, DefaultPage> = {
  about: {
    title: "About {{SITE_NAME}}",
    description: "{{SITE_NAME}} brings All India, Telangana and Andhra Pradesh government job notifications in a clean, easy-to-read format.",
    showDate: false,
    updated: "2026-12-05",
    body: `{{SITE_NAME}} is a government job alert website for people preparing for and applying to public sector jobs in India. We cover **All India** recruitments (central government, banks, railways, defence and more) and **state** recruitments, with a special focus on **Telangana** and **Andhra Pradesh**. Notifications from other states are grouped under **Other States**, and we will give more states their own pages over time.

## Why we built it

Most job alert sites are crowded with ads and long blocks of text, so it is hard to find the one thing you need: can I apply, and by when? {{SITE_NAME}} is built to be quick to read on a phone and a computer.

## What you get on every alert

- Key facts at the top: last date, vacancies, qualification, salary, age limit and fee.
- A short summary written in simple language.
- Clear steps on how to apply.
- Direct links to the official website and the official notification.
- A clear **Closed** tag once the last date has passed.

## How we work

We read the official notification and write a short summary of it. We always link to the official source so you can confirm every detail yourself. If we find a mistake, we correct it as soon as we can. Read more on [how we verify](/how-we-verify).

## Please note

{{SITE_NAME}} is an independent website and is not connected to any government department or recruiting body. Read our [Disclaimer](/disclaimer) for details.

## Get in touch

Spotted an error or want to suggest a notification? Write to us at [{{CONTACT_EMAIL}}](mailto:{{CONTACT_EMAIL}}).`,
  },

  "how-we-verify": {
    title: "How we verify",
    description: "How {{SITE_NAME}} checks job notifications against official sources, shows verification dates and handles corrections.",
    showDate: true,
    updated: "2026-12-05",
    body: `Wrong dates and fake notices cost aspirants real chances. This page explains how {{SITE_NAME}} tries to keep its information reliable, and what you should still check yourself.

## Where our information comes from

Every post is based on an official notification or the recruiting body's own website. Each post links to the official website and, where one exists, the official notification PDF, and shows the web address of each source so you can see where it points.

## A person reviews each post before it goes live

New posts start as drafts. They are checked against the official source before they are published. Nothing is published automatically.

## The “Verified” date

When a post shows **Verified** with a date, we checked it against the official source on that date. If a post does not show one, it has not been verified yet, so treat it with extra care and read the official notification before you act.

## We do not guess

If the official notification does not give a detail, such as a salary or an exam date, we show *Not specified in official notification* instead of filling it in.

## Corrections and changes

- A correction appears in a notice at the top of the post, with its date.
- Corrections and last-date changes are also listed under **Updates and corrections** on the post.
- If a recruitment is cancelled, the post stays online and is marked **Cancelled**.
- Posts that belong to the same recruitment are linked in a timeline: notification, admit card, answer key and result.

## What we do not do

- We do not ask candidates for money or personal documents.
- We do not accept payment to publish a notification or to change how it appears.
- We are not part of any government body, and we do not use government emblems or logos.

## How to check a notice yourself

- Open the official website from the link on the post and compare the details with the notification PDF.
- Look at the web address. Most government sites end in **.gov.in** or **.nic.in**. Some banks and boards use other addresses, so make sure it is the recruiter's own site.
- Be wary of anyone who asks for money to give you a job. Pay an application fee only on the official portal.
- Doubt a notice you saw on social media? Check it with [PIB Fact Check](https://factcheck.pib.gov.in/).

## Found a mistake?

Email [{{CONTACT_EMAIL}}](mailto:{{CONTACT_EMAIL}}) with the link to the post and what is wrong, and we will look into it. See also our [Disclaimer](/disclaimer).`,
  },

  terms: {
    title: "Terms of Use",
    description: "The terms for using {{SITE_NAME}}, an independent website about government job notifications.",
    showDate: true,
    updated: "2026-12-05",
    body: `By using {{SITE_NAME}} you agree to these terms. If you do not agree, please do not use the website.

## What this website is

{{SITE_NAME}} is an independent website that shares information about government job notifications, admit cards, results and answer keys. We are not a government body and are not affiliated with any recruiting organisation. See our [Disclaimer](/disclaimer).

## Information and accuracy

We work to keep our information accurate (see [How we verify](/how-we-verify)) but we do not guarantee it. The official notification is the only authoritative source. You are responsible for checking details on the official website before you apply or take any other action.

## No job guarantee and no fees

We do not conduct recruitment and cannot offer or guarantee a job, interview or result. We never charge candidates and never ask for payment or personal documents. Any person or page that asks for money in our name is not us.

## Using the website

- Use the website lawfully and do not try to disrupt it or gain access to parts that are not public.
- Do not copy the website's content in bulk, or with automated tools, without our written permission.
- Personal, non-commercial sharing of links to our pages is welcome.

## Content and ownership

The summaries, layout and design of {{SITE_NAME}} belong to us. Official notices, names, logos and marks belong to the bodies that issue or own them. We refer to organisations by name only to identify them, and this does not imply endorsement.

## External links

We link to official and other websites for your convenience. We do not control them and are not responsible for their content, availability or security.

## Limitation of liability

To the extent the law allows, {{SITE_NAME}} and its owners are not liable for any loss or damage, including missed deadlines or rejected applications, arising from your use of or reliance on this website.

## Changes

We may update these terms and the website at any time. The date above shows when the terms were last changed. Continued use means you accept the updated terms.

## Governing law and contact

These terms are governed by the laws of India. Questions about them can be sent to [{{CONTACT_EMAIL}}](mailto:{{CONTACT_EMAIL}}). Our handling of personal information is described in the [Privacy Policy](/privacy).`,
  },

  privacy: {
    title: "Privacy Policy",
    description: "What {{SITE_NAME}} collects when you visit, how cookies and advertising work, and how to contact us.",
    showDate: true,
    updated: "2026-12-05",
    body: `{{SITE_NAME}} (“we”, “us”) is an information website. You do not need an account to read it, and we do not ask visitors for personal details.

## What we collect

- **Server logs.** Our hosting records technical details of each visit, such as your IP address, browser, device, the pages you open and the time. We use them to keep the site secure and working.
- **Emails you send us.** If you write to us, we receive your email address and your message, and we use them only to reply.

## Cookies

The site itself sets cookies only for the sign-in of our own administrators. We do not give visitors cookies. Our advertising partners (see below) may set their own cookies when ads are shown.

## Advertising

We show ads served by third parties such as Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on your previous visits to this and other websites. Google's use of advertising cookies lets it and its partners show ads to you based on your visit to this site and other sites on the internet.

You can opt out of personalised advertising in [Google Ads Settings](https://adssettings.google.com), or opt out of some other vendors' use of cookies for personalised advertising at [aboutads.info](https://www.aboutads.info/choices/). You can also block or delete cookies in your browser settings. We do not control the cookies that advertisers set.

Ads are kept separate from our notifications. They do not affect what we publish or how we verify it.

## External links

Our posts link to official government and other websites. We are not responsible for their content or privacy practices.

## Children

The site is for a general audience. We do not knowingly collect personal information from children under 13.

## Changes

We may update this policy. The date at the top shows the latest change.

## Contact

Questions about this policy? Email [{{CONTACT_EMAIL}}](mailto:{{CONTACT_EMAIL}}).`,
  },

  disclaimer: {
    title: "Disclaimer",
    description: "{{SITE_NAME}} is an independent information website and is not a government organisation.",
    showDate: true,
    updated: "2026-12-02",
    body: `## We are not the government

{{SITE_NAME}} is an independent website that shares information about job notifications. We are **not** a government organisation and are not connected to, endorsed by or authorised by any government department, commission, board or recruiting agency.

## Verify before you apply

We try to keep our information accurate and up to date, but we cannot guarantee it. Dates, vacancies, eligibility, fees and other details can change or contain mistakes. The **official notification is the only authoritative source**. Always read it and apply only on the official website before you take any action.

## No job guarantee

We do not conduct recruitment, shortlist candidates or influence results. Nothing on this site is a promise or guarantee of a job or an interview.

## Beware of fraud

Genuine government recruitment does not ask for money to give you a job. We never ask candidates for money or personal documents. Be careful of anyone who claims to be connected to {{SITE_NAME}} and asks for payment. Only pay the application fee, if any, on the official recruitment website.

## External links

Links to other websites are provided for your convenience. We do not control these sites and are not responsible for their content, availability or security.

## Limitation of liability

{{SITE_NAME}} and its owners are not liable for any loss or damage, including missed deadlines or rejected applications, arising from the use of or reliance on information on this website.

## Corrections and takedown

If you notice an error or want a listing corrected or removed, email [{{CONTACT_EMAIL}}](mailto:{{CONTACT_EMAIL}}) and we will look into it.`,
  },

  contact: {
    title: "Contact us",
    description: "How to reach {{SITE_NAME}} to report an error, suggest a notification or send feedback.",
    showDate: false,
    updated: "2026-12-05",
    body: `Found an error, want to suggest a notification, or have feedback? Write to us:

**[{{CONTACT_EMAIL}}](mailto:{{CONTACT_EMAIL}})**

We usually reply within 2–3 working days.`,
  },
};
