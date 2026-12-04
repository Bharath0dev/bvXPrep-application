import StaticPage, { pageMetadata } from "@/components/StaticPage";

// Text comes from the database when an admin has edited it, otherwise from lib/defaultPages.ts.
export const dynamic = "force-dynamic";
export const generateMetadata = () => pageMetadata("how-we-verify");

export default function HowWeVerify() {
  return <StaticPage slug="how-we-verify" />;
}
