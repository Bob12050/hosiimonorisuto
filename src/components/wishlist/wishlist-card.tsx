import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { formatDate, visibilityLabels } from "@/lib/wishlists";
import type { WishlistSummary } from "@/types/wishlist";

interface WishlistCardProps {
  wishlist: WishlistSummary;
}

const visibilityTone = {
  private: "neutral",
  unlisted: "amber",
  public: "green",
} as const;

export function WishlistCard({ wishlist }: WishlistCardProps) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-[#e1d7ca] bg-white p-5 shadow-[0_10px_32px_rgba(93,77,60,0.06)] transition-colors hover:border-[#c9a995]">
      <div className="flex items-start justify-between gap-3">
        <Badge tone={visibilityTone[wishlist.visibility]}>
          {visibilityLabels[wishlist.visibility]}
        </Badge>
        <span className="text-xs text-[#83796e]">
          {formatDate(wishlist.updatedAt)} 更新
        </span>
      </div>
      <div className="mt-5 flex-1">
        <h2 className="text-lg font-bold leading-7 text-[#403830]">
          <Link
            href={`/wishlists/${wishlist.id}`}
            className="rounded-md outline-none before:absolute before:inset-0 focus-visible:ring-2 focus-visible:ring-[#b85f45] focus-visible:ring-offset-4"
          >
            {wishlist.name}
          </Link>
        </h2>
        <p className="mt-2 text-sm leading-7 text-[#746a5f]">
          {wishlist.description}
        </p>
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-[#eee7de] pt-4 text-sm">
        <span className="font-bold text-[#62584d]">
          {wishlist.itemCount} アイテム
        </span>
        <span className="font-bold text-[#a6533b] group-hover:underline">
          リストを見る →
        </span>
      </div>
    </article>
  );
}
