import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "ほしいものを、心地よく整理",
};

const features = [
  {
    mark: "01",
    title: "ひとつにまとめる",
    description: "気になる商品を、テーマごとのリストにすっきり整理できます。",
  },
  {
    mark: "02",
    title: "優先度がわかる",
    description: "価格や優先度、購入状況を記録して、次の一歩を選べます。",
  },
  {
    mark: "03",
    title: "必要な人と共有",
    description: "公開範囲を選び、家族や友人とリストを共有できる設計です。",
  },
];

export default function Home() {
  return (
    <main>
      <section className="overflow-hidden border-b border-[#e7ded2] bg-[#fffdf9]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-28">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#a6533b]">
              YOUR WISHES, IN ONE PLACE
            </p>
            <h1 className="mt-5 max-w-2xl text-4xl font-bold leading-[1.3] tracking-tight text-[#403830] sm:text-5xl lg:text-6xl">
              ほしいものを、
              <span className="text-[#b85f45]">心地よく</span>整理する。
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#6f655b] sm:text-lg">
              「ほしいもの帖」は、気になる商品やいつか叶えたいものを、
              やさしく見やすくまとめるためのアプリです。
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/wishlists" className="sm:min-w-40">
                リストを見る
                <span aria-hidden="true">→</span>
              </ButtonLink>
              <ButtonLink
                href="/wishlists/new"
                variant="secondary"
                className="sm:min-w-44"
              >
                新しいリストを作る
              </ButtonLink>
            </div>
          </div>

          <Link
            href="/wishlists/new-home"
            className="group relative mx-auto w-full max-w-md rounded-[2rem] border border-[#decfbe] bg-[#f6eee4] p-5 shadow-[0_24px_70px_rgba(95,72,51,0.14)] outline-none focus-visible:ring-2 focus-visible:ring-[#b85f45] focus-visible:ring-offset-4 lg:rotate-2"
            aria-label="新しい暮らしにほしいものリストを見る"
          >
            <div className="rounded-[1.4rem] bg-white p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-[#e2eee5] px-3 py-1 text-xs font-bold text-[#3f684c]">
                  公開
                </span>
                <span className="text-xs text-[#8b8177]">3 アイテム</span>
              </div>
              <p className="mt-7 text-xs font-bold tracking-[0.14em] text-[#a6533b]">
                MY WISHLIST
              </p>
              <h2 className="mt-2 text-2xl font-bold leading-9 text-[#403830]">
                新しい暮らしに
                <br />
                ほしいもの
              </h2>
              <div className="mt-6 grid grid-cols-3 gap-2" aria-hidden="true">
                <span className="aspect-square rounded-xl bg-[#f3e3d4]" />
                <span className="aspect-square rounded-xl bg-[#e2ebe4]" />
                <span className="aspect-square rounded-xl bg-[#dfe9e9]" />
              </div>
              <p className="mt-6 border-t border-[#eee7de] pt-4 text-sm font-bold text-[#a6533b] group-hover:underline">
                リストをひらく →
              </p>
            </div>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-bold tracking-[0.18em] text-[#a6533b]">
            SIMPLE &amp; USEFUL
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#403830]">
            迷わず使える、シンプルな道具
          </h2>
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.mark}
              className="rounded-2xl border border-[#e3d9cc] bg-[#fffdf9] p-5 sm:p-6"
            >
              <span className="text-sm font-bold text-[#bd765f]">
                {feature.mark}
              </span>
              <h3 className="mt-5 text-lg font-bold text-[#403830]">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-[#746a5f]">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
