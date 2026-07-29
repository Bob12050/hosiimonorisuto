import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <p className="text-sm font-bold tracking-[0.2em] text-[#a6533b]">404</p>
      <h1 className="mt-4 text-3xl font-bold text-[#403830]">
        ページが見つかりません
      </h1>
      <p className="mt-4 text-sm leading-7 text-[#746a5f]">
        お探しのリストは削除されたか、URLが変更された可能性があります。
      </p>
      <ButtonLink href="/wishlists" className="mt-8">
        リスト一覧へ戻る
      </ButtonLink>
    </main>
  );
}
