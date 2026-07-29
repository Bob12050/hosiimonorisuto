"use client";

import { useState } from "react";
import { EmptyState } from "@/components/ui/empty-state";
import { ItemCard } from "@/components/wishlist/item-card";
import type { WishlistItem } from "@/types/wishlist";

interface WishlistItemsSectionProps {
  wishlistId: string;
  initialItems: WishlistItem[];
}

export function WishlistItemsSection({
  wishlistId,
  initialItems,
}: WishlistItemsSectionProps) {
  const [items, setItems] = useState(initialItems);
  const [message, setMessage] = useState("");

  function handleEdit(item: WishlistItem) {
    setMessage(`「${item.name}」の編集機能は次のステップで実装予定です。`);
  }

  function handleDelete(item: WishlistItem) {
    setItems((currentItems) =>
      currentItems.filter((currentItem) => currentItem.id !== item.id),
    );
    setMessage(`「${item.name}」をモック上で削除しました。`);
  }

  return (
    <section aria-labelledby="items-heading">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-[#a6533b]">
            ITEMS
          </p>
          <h2 id="items-heading" className="mt-1 text-2xl font-bold text-[#403830]">
            アイテム
          </h2>
        </div>
        <p className="text-sm font-bold text-[#746a5f]">{items.length} 件</p>
      </div>
      <p role="status" className="mb-4 min-h-5 text-sm text-[#5f755f]">
        {message}
      </p>
      {items.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="アイテムはまだありません"
          description="気になる商品を見つけたら、このリストへ追加しておきましょう。"
          actionHref={`/wishlists/${wishlistId}/items/new`}
          actionLabel="最初のアイテムを追加"
        />
      )}
    </section>
  );
}
