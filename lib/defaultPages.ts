// Built-in text for the editable static pages. A page uses this until an admin saves their own version.
// Placeholders: {{SITE_NAME}} and {{CONTACT_EMAIL}}.
export type DefaultPage = { title: string; description: string; showDate: boolean; updated: string; body: string };

export const PAGE_SLUGS = ["about", "how-we-verify", "terms", "privacy", "disclaimer", "contact"] as const;
export type PageSlug = (typeof PAGE_SLUGS)[number];

export const isPageSlug = (s: string): s is PageSlug => (PAGE_SLUGS as readonly string[]).includes(s);

export const DEFAULT_PAGES: Record<PageSlug, DefaultPage> = {
  about: {
    title: "About {{SITE_NAME}}",
    description: "{{SITE_NAME}} brings All India and Telangana government job notifications in a clean, easy-to-read format.",
    showDate: false,
    updated: "2026-12-05",
    body: `{{SITE_NAME}} is a government job alert website for people preparing for and applying to public sector jobs in India. We cover **All India** recruitments (central government, banks, railways, defence and more) and **state** recruitments, with a special focus on **Telangana**.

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
    description: "How {{SITE_NAME}} collects, uses and protects information when you visit the website.",
    showDate: true,
    updated: "2026-12-02",
    body: `This policy explains what information {{SITE_NAME}} (“we”, “us”) collects when you visit our website, and how it is used. By using the site you agree to this policy.

## Information we collect

- **Log data.** Like most websites, our servers may automatically record your IP address, browser type, device, pages visited and the time of your visit. We use this to keep the site secure and working properly.
- **Information you send us.** If you email us, we receive your email address and whatever you write, and we use it only to reply.

You do not need an account to read job alerts, and we do not ask for personal details to browse the site.

## Cookies

Cookies are small files stored on your device. We and our partners may use cookies to understand how the site is used and to show advertisements. You can block or delete cookies in your browser settings, though some features may not work as expected.

## Advertising

We may show ads from third-party networks such as Google AdSense. These companies may use cookies to show ads based on your visits to this and other websites. You can manage or opt out of personalised advertising at [google.com/settings/ads](https://www.google.com/settings/ads). We do not control the cookies these third parties set.

## External links

Our alerts link to official government and other external websites. We are not responsible for their content or privacy practices, so please read their policies.

## How we use information

We use the information above to operate and improve the website, keep it secure, respond to messages and show relevant ads. We do not sell your personal information.

## Data security

We take reasonable steps to protect the site and its data, but no method of transmission or storage on the internet is completely secure.

## Children

The site is meant for a general audience and we do not knowingly collect personal information from children under 13.

## Changes to this policy

We may update this policy from time to time. The date at the top shows when it was last changed.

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
