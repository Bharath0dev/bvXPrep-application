import Prose from "@/components/Prose";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/constants";

export const metadata = {
  title: "Privacy Policy",
  description: "How bvX Prep collects, uses and protects information when you visit the website.",
};

export default function Privacy() {
  return (
    <Prose title="Privacy Policy">
      <p className="text-sm text-slate-600">Last updated: 2 December 2026</p>
      <p>
        This policy explains what information {SITE_NAME} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects when you
        visit our website, and how it is used. By using the site you agree to this policy.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Log data.</strong> Like most websites, our servers may automatically record your IP address,
          browser type, device, pages visited and the time of your visit. We use this to keep the site secure and
          working properly.
        </li>
        <li>
          <strong>Information you send us.</strong> If you email us, we receive your email address and whatever you
          write, and we use it only to reply.
        </li>
      </ul>
      <p>You do not need an account to read job alerts, and we do not ask for personal details to browse the site.</p>

      <h2>Cookies</h2>
      <p>
        Cookies are small files stored on your device. We and our partners may use cookies to understand how the
        site is used and to show advertisements. You can block or delete cookies in your browser settings, though
        some features may not work as expected.
      </p>

      <h2>Advertising</h2>
      <p>
        We may show ads from third-party networks such as Google AdSense. These companies may use cookies to show
        ads based on your visits to this and other websites. You can manage or opt out of personalised advertising
        at <a href="https://www.google.com/settings/ads" rel="noopener noreferrer">google.com/settings/ads</a>.
        We do not control the cookies these third parties set.
      </p>

      <h2>External links</h2>
      <p>
        Our alerts link to official government and other external websites. We are not responsible for their
        content or privacy practices, so please read their policies.
      </p>

      <h2>How we use information</h2>
      <p>
        We use the information above to operate and improve the website, keep it secure, respond to messages and
        show relevant ads. We do not sell your personal information.
      </p>

      <h2>Data security</h2>
      <p>
        We take reasonable steps to protect the site and its data, but no method of transmission or storage on the
        internet is completely secure.
      </p>

      <h2>Children</h2>
      <p>
        The site is meant for a general audience and we do not knowingly collect personal information from
        children under 13.
      </p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy from time to time. The date at the top shows when it was last changed.</p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </Prose>
  );
}
