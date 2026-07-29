import type { Metadata } from "next";
import Link from "next/link";
import { CreateWishlistForm } from "@/components/wishlist/create-wishlist-form";

export const metadata: Metadata = {
  title: "新しいリストを作る",
};

export default function NewWishlistPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <nav aria-label="パンくず" className="text-sm text-[#786e64]">
        <ol className="flex items-center gap-2">
          <li>
            <Link
              href="/wishlists"
              className="rounded-md font-bold underline decoration-[#cdb9a9] underline-offset-4 hover:text-[#a6533b] focus-visible:outline-2 focus-visible:outline-[#b85f45]"
            >
              リスト一覧
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">新しいリスト</li>
        </ol>
      </nav>

      <div className="mt-7">
        <p className="text-xs font-bold tracking-[0.18em] text-[#a6533b]">
          NEW WISHLIST
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#403830] sm:text-4xl">
          新しいリストを作る
        </h1>
        <p className="mt-3 text-sm leading-7 text-[#746a5f]">
          テーマを決めて、気になるものを集める場所を作りましょう。
        </p>
      </div>

      <section
        className="mt-8 rounded-2xl border border-[#e0d5c8] bg-[#fffdf9] p-5 shadow-[0_16px_45px_rgba(93,77,60,0.06)] sm:p-8"
        aria-label="新しいリスト作成フォーム"
      >
        <CreateWishlistForm />
      </section>
    </main>
  );
}
