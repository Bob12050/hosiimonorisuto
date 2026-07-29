import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";

function HeartMark() {
  return (
    <span
      className="flex size-9 items-center justify-center rounded-xl bg-[#b85f45] text-white shadow-sm"
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none">
        <path
          d="M20.8 5.9c-1.8-2.2-5.2-2.4-7.2-.4L12 7.1l-1.6-1.6c-2-2-5.4-1.8-7.2.4-1.6 2-1.3 5 .6 6.8L12 20l8.2-7.3c1.9-1.8 2.2-4.8.6-6.8Z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}

export function AppHeader() {
  return (
    <header className="border-b border-[#e7ded2] bg-[#fffdf9]/95">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-xl font-bold tracking-tight text-[#403830] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b85f45]"
          aria-label="ほしいもの帖 トップページ"
        >
          <HeartMark />
          <span>ほしいもの帖</span>
        </Link>
        <nav className="flex items-center gap-1" aria-label="メインナビゲーション">
          <Link
            href="/wishlists"
            className="rounded-lg px-3 py-2 text-sm font-bold text-[#62584d] hover:bg-[#f4ede3] hover:text-[#403830] focus-visible:outline-2 focus-visible:outline-[#b85f45]"
          >
            リスト一覧
          </Link>
          <ButtonLink
            href="/wishlists/new"
            className="hidden min-h-10 px-3 sm:inline-flex"
          >
            新しいリスト
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
