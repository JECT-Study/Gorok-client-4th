import Link from "next/link";

export function HomeTopBar() {
  return (
    <header className="flex h-14 w-full shrink-0 items-center bg-white pr-3 pl-5 min-[992px]:hidden">
      <Link href="/" aria-label="홈" className="shrink-0">
        <img
          src="/gnb/logo.svg"
          alt="Gorok"
          width={95.902}
          height={28}
          className="block h-7 w-[95.902px] max-w-none"
        />
      </Link>
    </header>
  );
}
