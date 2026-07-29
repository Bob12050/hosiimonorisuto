import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { WishlistCard } from "@/components/wishlist/wishlist-card";
import { getWishlistSummaries } from "@/lib/wishlists";

export const metadata: Metadata = {
  title: "ほしい物リスト一覧",
};

export default function WishlistsPage() {
  const wishlists = getWishlistSummaries();

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="flex flex-col gap-5 border-b border-[#e4dbcf] pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold tracking-[0.18em] text-[#a6533b]">
            WISHLISTS
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#403830] sm:text-4xl">
            ほしい物リスト
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-7 text-[#746a5f] sm:text-base">
            気になるものをテーマごとに整理して、今の気持ちを見渡しましょう。
          </p>
        </div>
        <ButtonLink href="/wishlists/new" className="sm:min-w-40">
          <span aria-hidden="true">＋</span>
          新しいリスト
        </ButtonLink>
      </div>

      <section className="mt-8" aria-label="ほしい物リスト">
        {wishlists.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {wishlists.map((wishlist) => (
              <WishlistCard key={wishlist.id} wishlist={wishlist} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="リストはまだありません"
            description="まずは、気になっているものを集めるためのリストを作ってみましょう。"
            actionHref="/wishlists/new"
            actionLabel="最初のリストを作る"
          />
        )}
      </section>
    </main>
  );
}
