import Prose from "@/components/Prose";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <Prose title="Contact us">
      <p>Found an error, want to suggest a notification, or have feedback? Write to us:</p>
      <p className="text-lg font-semibold">
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
      <p>We usually reply within 2–3 working days.</p>
    </Prose>
  );
}
