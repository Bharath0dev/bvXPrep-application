import Prose from "@/components/Prose";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/constants";

export const metadata = {
  title: "Disclaimer",
  description: "bvX Prep is an independent information website and is not a government organisation.",
};

export default function Disclaimer() {
  return (
    <Prose title="Disclaimer">
      <p className="text-sm text-slate-600">Last updated: 2 December 2026</p>

      <h2>We are not the government</h2>
      <p>
        {SITE_NAME} is an independent website that shares information about job notifications. We are{" "}
        <strong>not</strong> a government organisation and are not connected to, endorsed by or authorised by any
        government department, commission, board or recruiting agency.
      </p>

      <h2>Verify before you apply</h2>
      <p>
        We try to keep our information accurate and up to date, but we cannot guarantee it. Dates, vacancies,
        eligibility, fees and other details can change or contain mistakes. The <strong>official notification is
        the only authoritative source</strong>. Always read it and apply only on the official website before you
        take any action.
      </p>

      <h2>No job guarantee</h2>
      <p>
        We do not conduct recruitment, shortlist candidates or influence results. Nothing on this site is a promise
        or guarantee of a job or an interview.
      </p>

      <h2>Beware of fraud</h2>
      <p>
        Genuine government recruitment does not ask for money to give you a job. We never ask candidates for money
        or personal documents. Be careful of anyone who claims to be connected to {SITE_NAME} and asks for payment.
        Only pay the application fee, if any, on the official recruitment website.
      </p>

      <h2>External links</h2>
      <p>
        Links to other websites are provided for your convenience. We do not control these sites and are not
        responsible for their content, availability or security.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        {SITE_NAME} and its owners are not liable for any loss or damage, including missed deadlines or rejected
        applications, arising from the use of or reliance on information on this website.
      </p>

      <h2>Corrections and takedown</h2>
      <p>
        If you notice an error or want a listing corrected or removed, email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we will look into it.
      </p>
    </Prose>
  );
}
