export type WishlistVisibility = "private" | "unlisted" | "public";

export type WishlistItemPriority = "low" | "medium" | "high";

export type WishlistItemStatus =
  | "wanted"
  | "planned"
  | "purchased"
  | "received";

export type Currency = "JPY";

export interface Wishlist {
  id: string;
  name: string;
  description: string;
  visibility: WishlistVisibility;
  createdAt: string;
  updatedAt: string;
}

export interface WishlistItem {
  id: string;
  wishlistId: Wishlist["id"];
  name: string;
  productUrl: string;
  imageUrl: string;
  price: number;
  currency: Currency;
  category: string;
  priority: WishlistItemPriority;
  status: WishlistItemStatus;
  note: string;
  createdAt: string;
  updatedAt: string;
}

export interface WishlistSummary extends Wishlist {
  itemCount: number;
}
