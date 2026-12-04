import Link from "next/link";
import type { ReactNode } from "react";

// A small, safe Markdown subset for the editable pages. It never emits raw HTML, so page text cannot inject
// markup or script. Supported: ## / ### headings, paragraphs, - and 1. lists, **bold**, *italic*, [text](url).
// Links must be http(s), mailto, a site path (/...) or an anchor (#...); anything else is shown as plain text.
const SAFE_URL = /^(https?:\/\/|mailto:|\/|#)/i;
const INLINE = /\*\*(.+?)\*\*|\*(.+?)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

export type MarkdownVars = Record<string, string>;

function fill(text: string, vars: MarkdownVars) {
  return text.replace(/\{\{\s*([A-Z_]+)\s*\}\}/g, (whole, name: string) => vars[name] ?? whole);
}

function inline(text: string, path: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let n = 0;
  for (const m of text.matchAll(INLINE)) {
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    const key = `${path}.${n++}`;
    if (m[1] !== undefined) out.push(<strong key={key}>{inline(m[1], key)}</strong>);
    else if (m[2] !== undefined) out.push(<em key={key}>{inline(m[2], key)}</em>);
    else if (!SAFE_URL.test(m[4])) out.push(m[3]);
    else if (m[4].startsWith("/") || m[4].startsWith("#")) out.push(<Link key={key} href={m[4]}>{m[3]}</Link>);
    else if (m[4].toLowerCase().startsWith("mailto:")) out.push(<a key={key} href={m[4]}>{m[3]}</a>);
    else out.push(<a key={key} href={m[4]} target="_blank" rel="noopener noreferrer">{m[3]}</a>);
    last = at + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

type Block =
  | { t: "h2" | "h3" | "p"; text: string }
  | { t: "ul" | "ol"; items: string[] };

function parse(body: string): Block[] {
  const blocks: Block[] = [];
  let para: string[] = [];
  const flush = () => {
    if (para.length) blocks.push({ t: "p", text: para.join(" ") });
    para = [];
  };
  for (const raw of body.replace(/\r\n/g, "\n").split("\n")) {
    const line = raw.trimEnd();
    const last = blocks[blocks.length - 1];
    let m: RegExpMatchArray | null;
    if (!line.trim()) flush();
    else if ((m = line.match(/^(#{1,3})\s+(.*)$/))) {
      flush();
      blocks.push({ t: m[1].length === 3 ? "h3" : "h2", text: m[2] });
    } else if ((m = line.match(/^\s*[-*]\s+(.*)$/)) && !line.startsWith("**")) {
      flush();
      if (last?.t === "ul") last.items.push(m[1]);
      else blocks.push({ t: "ul", items: [m[1]] });
    } else if ((m = line.match(/^\s*\d+[.)]\s+(.*)$/))) {
      flush();
      if (last?.t === "ol") last.items.push(m[1]);
      else blocks.push({ t: "ol", items: [m[1]] });
    } else if (/^\s{2,}\S/.test(line) && (last?.t === "ul" || last?.t === "ol") && !para.length) {
      last.items[last.items.length - 1] += " " + line.trim(); // continuation of a list item
    } else para.push(line.trim());
  }
  flush();
  return blocks;
}

export function renderMarkdown(body: string, vars: MarkdownVars = {}): ReactNode {
  return parse(fill(body, vars)).map((b, i) => {
    const k = `b${i}`;
    switch (b.t) {
      case "h2": return <h2 key={k}>{inline(b.text, k)}</h2>;
      case "h3": return <h3 key={k}>{inline(b.text, k)}</h3>;
      case "p": return <p key={k}>{inline(b.text, k)}</p>;
      case "ul": return <ul key={k}>{b.items.map((x, j) => <li key={j}>{inline(x, `${k}.${j}`)}</li>)}</ul>;
      case "ol": return <ol key={k}>{b.items.map((x, j) => <li key={j}>{inline(x, `${k}.${j}`)}</li>)}</ol>;
    }
  });
}

export { fill as fillPlaceholders };
