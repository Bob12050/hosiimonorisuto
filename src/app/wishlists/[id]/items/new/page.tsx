import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddItemForm } from "@/components/wishlist/add-item-form";
import { getWishlistById } from "@/lib/wishlists";

export const metadata: Metadata = {
  title: "アイテムを追加",
};

interface AddItemPageProps {
  params: Promise<{ id: string }>;
}

export default async function AddItemPage({ params }: AddItemPageProps) {
  const { id } = await params;
  const wishlist = getWishlistById(id);

  if (!wishlist) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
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
          <li>
            <Link
              href={`/wishlists/${wishlist.id}`}
              className="rounded-md font-bold underline decoration-[#cdb9a9] underline-offset-4 hover:text-[#a6533b] focus-visible:outline-2 focus-visible:outline-[#b85f45]"
            >
              {wishlist.name}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">アイテム追加</li>
        </ol>
      </nav>

      <div className="mt-7">
        <p className="text-xs font-bold tracking-[0.18em] text-[#a6533b]">
          ADD ITEM
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#403830] sm:text-4xl">
          アイテムを追加
        </h1>
        <p className="mt-3 text-sm leading-7 text-[#746a5f]">
          「{wishlist.name}」に、新しいほしいものを登録します。
        </p>
      </div>

      <section
        className="mt-8 rounded-2xl border border-[#e0d5c8] bg-[#fffdf9] p-5 shadow-[0_16px_45px_rgba(93,77,60,0.06)] sm:p-8"
        aria-label="アイテム追加フォーム"
      >
        <AddItemForm wishlistId={wishlist.id} />
      </section>
    </main>
  );
}
