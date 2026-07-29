import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { buttonClassName } from "@/components/ui/button";
import { formatPrice, priorityLabels, statusLabels } from "@/lib/wishlists";
import type {
  WishlistItem,
  WishlistItemPriority,
  WishlistItemStatus,
} from "@/types/wishlist";

interface ItemCardProps {
  item: WishlistItem;
  onEdit: (item: WishlistItem) => void;
  onDelete: (item: WishlistItem) => void;
}

const priorityTone: Record<
  WishlistItemPriority,
  "neutral" | "amber" | "rose"
> = {
  low: "neutral",
  medium: "amber",
  high: "rose",
};

const statusTone: Record<
  WishlistItemStatus,
  "rose" | "amber" | "blue" | "green"
> = {
  wanted: "rose",
  planned: "amber",
  purchased: "blue",
  received: "green",
};

export function ItemCard({ item, onEdit, onDelete }: ItemCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-[#e1d7ca] bg-white shadow-[0_10px_30px_rgba(93,77,60,0.06)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#f4efe7]">
        <Image
          src={item.imageUrl}
          alt={`${item.name}の商品画像`}
          fill
          loading="eager"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 hover:scale-[1.02]"
        />
      </div>
      <div className="p-5">
        <div className="flex flex-wrap gap-2">
          <Badge tone={priorityTone[item.priority]}>
            優先度：{priorityLabels[item.priority]}
          </Badge>
          <Badge tone={statusTone[item.status]}>
            {statusLabels[item.status]}
          </Badge>
        </div>
        <p className="mt-4 text-xs font-bold text-[#8a7765]">{item.category}</p>
        <h3 className="mt-1 text-lg font-bold leading-7 text-[#403830]">
          {item.name}
        </h3>
        <p className="mt-2 text-xl font-bold tracking-tight text-[#a6533b]">
          {formatPrice(item.price, item.currency)}
        </p>
        {item.note ? (
          <p className="mt-3 text-sm leading-6 text-[#746a5f]">{item.note}</p>
        ) : null}
        <a
          href={item.productUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex min-h-10 items-center rounded-lg text-sm font-bold text-[#8f4a36] underline decoration-[#d8b6a9] underline-offset-4 hover:text-[#6f3727] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b85f45]"
          aria-label={`${item.name}の商品ページを新しいタブで開く`}
        >
          商品ページを見る ↗
        </a>
        <div className="mt-5 grid grid-cols-2 gap-2 border-t border-[#eee7de] pt-4">
          <button
            type="button"
            onClick={() => onEdit(item)}
            className={buttonClassName("secondary", true)}
            aria-label={`${item.name}を編集`}
          >
            編集
          </button>
          <button
            type="button"
            onClick={() => onDelete(item)}
            className={buttonClassName("danger", true)}
            aria-label={`${item.name}を削除`}
          >
            削除
          </button>
        </div>
      </div>
    </article>
  );
}
