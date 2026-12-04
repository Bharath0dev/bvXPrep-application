import Link from "next/link";
import Prose from "@/components/Prose";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/constants";

export const metadata = {
  title: "Terms of Use",
  description: "The terms for using bvX Prep, an independent website about government job notifications.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <Prose title="Terms of Use">
      <p className="text-sm text-slate-600">Last updated: 5 December 2026</p>
      <p>
        By using {SITE_NAME} you agree to these terms. If you do not agree, please do not use the website.
      </p>

      <h2>What this website is</h2>
      <p>
        {SITE_NAME} is an independent website that shares information about government job notifications, admit
        cards, results and answer keys. We are not a government body and are not affiliated with any recruiting
        organisation. See our <Link href="/disclaimer">Disclaimer</Link>.
      </p>

      <h2>Information and accuracy</h2>
      <p>
        We work to keep our information accurate (see <Link href="/how-we-verify">How we verify</Link>) but we do not
        guarantee it. The official notification is the only authoritative source. You are responsible for checking
        details on the official website before you apply or take any other action.
      </p>

      <h2>No job guarantee and no fees</h2>
      <p>
        We do not conduct recruitment and cannot offer or guarantee a job, interview or result. We never charge
        candidates and never ask for payment or personal documents. Any person or page that asks for money in
        our name is not us.
      </p>

      <h2>Using the website</h2>
      <ul>
        <li>Use the website lawfully and do not try to disrupt it or gain access to parts that are not public.</li>
        <li>Do not copy the website&apos;s content in bulk, or with automated tools, without our written permission.</li>
        <li>Personal, non-commercial sharing of links to our pages is welcome.</li>
      </ul>

      <h2>Content and ownership</h2>
      <p>
        The summaries, layout and design of {SITE_NAME} belong to us. Official notices, names, logos and marks
        belong to the bodies that issue or own them. We refer to organisations by name only to identify them, and
        this does not imply endorsement.
      </p>

      <h2>External links</h2>
      <p>
        We link to official and other websites for your convenience. We do not control them and are not responsible
        for their content, availability or security.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the extent the law allows, {SITE_NAME} and its owners are not liable for any loss or damage, including
        missed deadlines or rejected applications, arising from your use of or reliance on this website.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms and the website at any time. The date above shows when the terms were last
        changed. Continued use means you accept the updated terms.
      </p>

      <h2>Governing law and contact</h2>
      <p>
        These terms are governed by the laws of India. Questions about them can be sent to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Our handling of personal information is described in
        the <Link href="/privacy">Privacy Policy</Link>.
      </p>
    </Prose>
  );
}
