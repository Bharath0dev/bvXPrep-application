import Link from "next/link";
import HeaderNav from "./HeaderNav";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 bg-black text-white shadow">
      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 sm:py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight sm:text-xl">
          <span
            role="img"
            aria-label="BVX Prep"
            className="block h-12 w-[73px] bg-no-repeat sm:h-14 sm:w-[85px]"
            style={{ backgroundImage: "url(/logo.webp)", backgroundSize: "121.75% auto", backgroundPosition: "67% 52%" }}
          />
        </Link>
        <HeaderNav />
      </div>
    </header>
  );
}
