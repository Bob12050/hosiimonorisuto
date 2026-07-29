import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { ShareButton } from "@/components/wishlist/share-button";
import { WishlistItemsSection } from "@/components/wishlist/wishlist-items-section";
import {
  formatDate,
  getWishlistById,
  getWishlistItems,
  visibilityLabels,
} from "@/lib/wishlists";

interface WishlistDetailPageProps {
  params: Promise<{ id: string }>;
}

const visibilityTone = {
  private: "neutral",
  unlisted: "amber",
  public: "green",
} as const;

export async function generateMetadata({
  params,
}: WishlistDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const wishlist = getWishlistById(id);

  return {
    title: wishlist?.name ?? "リストが見つかりません",
  };
}

export default async function WishlistDetailPage({
  params,
}: WishlistDetailPageProps) {
  const { id } = await params;
  const wishlist = getWishlistById(id);

  if (!wishlist) {
    notFound();
  }

  const items = getWishlistItems(wishlist.id);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <nav aria-label="パンくず" className="text-sm text-[#786e64]">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link
              href="/wishlists"
              className="rounded-md font-bold underline decoration-[#cdb9a9] underline-offset-4 hover:text-[#a6533b] focus-visible:outline-2 focus-visible:outline-[#b85f45]"
            >
              リスト一覧
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="truncate">
            {wishlist.name}
          </li>
        </ol>
      </nav>

      <section className="mt-6 rounded-3xl border border-[#e0d4c5] bg-[#fffdf9] p-5 shadow-[0_18px_50px_rgba(93,77,60,0.07)] sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-3xl">
            <Badge tone={visibilityTone[wishlist.visibility]}>
              {visibilityLabels[wishlist.visibility]}
            </Badge>
            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#403830] sm:text-4xl">
              {wishlist.name}
            </h1>
            <p className="mt-4 text-sm leading-7 text-[#6f655b] sm:text-base">
              {wishlist.description}
            </p>
            <p className="mt-4 text-xs text-[#8a8075]">
              {formatDate(wishlist.updatedAt)} 更新
            </p>
          </div>
          <div className="flex flex-wrap gap-3 sm:justify-end">
            <ShareButton />
            <ButtonLink href={`/wishlists/${wishlist.id}/items/new`}>
              <span aria-hidden="true">＋</span>
              アイテム追加
            </ButtonLink>
          </div>
        </div>
      </section>

      <div className="mt-10 sm:mt-12">
        <WishlistItemsSection
          wishlistId={wishlist.id}
          initialItems={items}
        />
      </div>
    </main>
  );
}
