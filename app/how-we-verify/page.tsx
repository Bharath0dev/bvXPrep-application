import Link from "next/link";
import Prose from "@/components/Prose";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/constants";

export const metadata = {
  title: "How we verify",
  description: "How bvX Prep checks job notifications against official sources, shows verification dates and handles corrections.",
  alternates: { canonical: "/how-we-verify" },
};

export default function HowWeVerify() {
  return (
    <Prose title="How we verify">
      <p className="text-sm text-slate-600">Last updated: 5 December 2026</p>
      <p>
        Wrong dates and fake notices cost aspirants real chances. This page explains how {SITE_NAME} tries to keep
        its information reliable, and what you should still check yourself.
      </p>

      <h2>Where our information comes from</h2>
      <p>
        Every post is based on an official notification or the recruiting body&apos;s own website. Each post links to
        the official website and, where one exists, the official notification PDF, and shows the web address of
        each source so you can see where it points.
      </p>

      <h2>A person reviews each post before it goes live</h2>
      <p>
        New posts start as drafts. They are checked against the official source before they are published.
        Nothing is published automatically.
      </p>

      <h2>The &ldquo;Verified&rdquo; date</h2>
      <p>
        When a post shows <strong>Verified</strong> with a date, we checked it against the official source on that
        date. If a post does not show one, it has not been verified yet, so treat it with extra care and read the
        official notification before you act.
      </p>

      <h2>We do not guess</h2>
      <p>
        If the official notification does not give a detail, such as a salary or an exam date, we show{" "}
        <em>Not specified in official notification</em> instead of filling it in.
      </p>

      <h2>Corrections and changes</h2>
      <ul>
        <li>A correction appears in a notice at the top of the post, with its date.</li>
        <li>Corrections and last-date changes are also listed under <strong>Updates and corrections</strong> on the post.</li>
        <li>If a recruitment is cancelled, the post stays online and is marked <strong>Cancelled</strong>.</li>
        <li>Posts that belong to the same recruitment are linked in a timeline: notification, admit card, answer key and result.</li>
      </ul>

      <h2>What we do not do</h2>
      <ul>
        <li>We do not ask candidates for money or personal documents.</li>
        <li>We do not accept payment to publish a notification or to change how it appears.</li>
        <li>We are not part of any government body, and we do not use government emblems or logos.</li>
      </ul>

      <h2>How to check a notice yourself</h2>
      <ul>
        <li>Open the official website from the link on the post and compare the details with the notification PDF.</li>
        <li>Look at the web address. Most government sites end in <strong>.gov.in</strong> or <strong>.nic.in</strong>. Some banks and boards use other addresses, so make sure it is the recruiter&apos;s own site.</li>
        <li>Be wary of anyone who asks for money to give you a job. Pay an application fee only on the official portal.</li>
        <li>
          Doubt a notice you saw on social media? Check it with{" "}
          <a href="https://factcheck.pib.gov.in/" target="_blank" rel="noopener noreferrer">PIB Fact Check</a>.
        </li>
      </ul>

      <h2>Found a mistake?</h2>
      <p>
        Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with the link to the post and what is wrong, and
        we will look into it. See also our <Link href="/disclaimer">Disclaimer</Link>.
      </p>
    </Prose>
  );
}
