import { mockWishlistItems, mockWishlists } from "@/data/mock-wishlists";
import type {
  Wishlist,
  WishlistItem,
  WishlistItemPriority,
  WishlistItemStatus,
  WishlistSummary,
  WishlistVisibility,
} from "@/types/wishlist";

export const visibilityLabels: Record<WishlistVisibility, string> = {
  private: "非公開",
  unlisted: "限定公開",
  public: "公開",
};

export const priorityLabels: Record<WishlistItemPriority, string> = {
  low: "低",
  medium: "中",
  high: "高",
};

export const statusLabels: Record<WishlistItemStatus, string> = {
  wanted: "ほしい",
  planned: "購入予定",
  purchased: "購入済み",
  received: "受取済み",
};

export function getWishlistSummaries(): WishlistSummary[] {
  return mockWishlists.map((wishlist) => ({
    ...wishlist,
    itemCount: mockWishlistItems.filter(
      (item) => item.wishlistId === wishlist.id,
    ).length,
  }));
}

export function getWishlistById(id: string): Wishlist | undefined {
  return mockWishlists.find((wishlist) => wishlist.id === id);
}

export function getWishlistItems(wishlistId: string): WishlistItem[] {
  return mockWishlistItems.filter((item) => item.wishlistId === wishlistId);
}

export function formatPrice(price: number, currency: "JPY"): string {
  return new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatDate(value: string): string {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(value));
}
