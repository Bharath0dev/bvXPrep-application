import Link from "next/link";
import Prose from "@/components/Prose";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/constants";

export const metadata = {
  title: "About Us",
  description: "bvX Prep brings All India and Telangana government job notifications in a clean, easy-to-read format.",
};

export default function About() {
  return (
    <Prose title={`About ${SITE_NAME}`}>
      <p>
        {SITE_NAME} is a government job alert website for people preparing for and applying to public sector jobs
        in India. We cover <strong>All India</strong> recruitments (central government, banks, railways, defence
        and more) and <strong>state</strong> recruitments, with a special focus on <strong>Telangana</strong>.
      </p>

      <h2>Why we built it</h2>
      <p>
        Most job alert sites are crowded with ads and long blocks of text, so it is hard to find the one thing you
        need: can I apply, and by when? {SITE_NAME} is built to be quick to read on a phone and a computer.
      </p>

      <h2>What you get on every alert</h2>
      <ul>
        <li>Key facts at the top: last date, vacancies, qualification, salary, age limit and fee.</li>
        <li>A short summary written in simple language.</li>
        <li>Clear steps on how to apply.</li>
        <li>Direct links to the official website and the official notification.</li>
        <li>A clear <strong>Closed</strong> tag once the last date has passed.</li>
      </ul>

      <h2>How we work</h2>
      <p>
        We read the official notification and write a short summary of it. We always link to the official source so
        you can confirm every detail yourself. If we find a mistake, we correct it as soon as we can. Read more on{" "}
        <Link href="/how-we-verify">how we verify</Link>.
      </p>

      <h2>Please note</h2>
      <p>
        {SITE_NAME} is an independent website and is not connected to any government department or recruiting
        body. Read our <Link href="/disclaimer">Disclaimer</Link> for details.
      </p>

      <h2>Get in touch</h2>
      <p>
        Spotted an error or want to suggest a notification? Write to us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </Prose>
  );
}
