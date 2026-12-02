export default function Prose({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-3xl font-extrabold">{title}</h1>
      <div className="space-y-4 text-slate-700 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_ul]:list-disc [&_ul]:pl-5 [&_a]:text-primary-700 [&_a]:underline">
        {children}
      </div>
    </article>
  );
}
