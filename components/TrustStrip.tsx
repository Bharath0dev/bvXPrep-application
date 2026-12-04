// Short fraud warning shown on every post. PIB Fact Check is the government's own fake-news checker.
export default function TrustStrip() {
  return (
    <aside className="mt-5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950">
      <p className="font-semibold">Stay safe from fake recruitment notices</p>
      <ul className="mt-1 list-disc space-y-0.5 pl-5">
        <li>Nobody can guarantee you a job for money. Pay an application fee only on the recruiting body&apos;s own official portal.</li>
        <li>Check the web address. Most government sites end in <b>.gov.in</b> or <b>.nic.in</b>.</li>
        <li>
          Unsure about a notice? Check it with{" "}
          <a href="https://factcheck.pib.gov.in/" target="_blank" rel="noopener noreferrer" className="font-semibold underline">PIB Fact Check</a>.
        </li>
      </ul>
    </aside>
  );
}
