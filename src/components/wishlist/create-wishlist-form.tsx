"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { buttonClassName } from "@/components/ui/button";

const fieldClassName =
  "mt-2 min-h-12 w-full rounded-xl border border-[#d8cdbf] bg-white px-3.5 py-3 text-base text-[#403830] outline-none transition placeholder:text-[#aaa096] focus:border-[#b85f45] focus:ring-3 focus:ring-[#efd8cf]";

export function CreateWishlistForm() {
  const [createdName, setCreatedName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSubmitting(true);
    window.setTimeout(() => {
      setCreatedName(String(formData.get("name") ?? ""));
      setIsSubmitting(false);
      form.reset();
    }, 500);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {createdName ? (
        <div
          className="rounded-xl border border-[#bdd3c2] bg-[#edf6ef] p-4 text-sm leading-6 text-[#365a40]"
          role="status"
        >
          <p className="font-bold">「{createdName}」を作成しました。</p>
          <p>現在はモック処理のため、一覧には保存されません。</p>
        </div>
      ) : null}
      <div>
        <label htmlFor="name" className="text-sm font-bold text-[#4b4239]">
          リスト名 <span className="text-[#a34731]">必須</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="off"
          placeholder="例：新しい暮らしにほしいもの"
          className={fieldClassName}
        />
      </div>
      <div>
        <label
          htmlFor="description"
          className="text-sm font-bold text-[#4b4239]"
        >
          説明
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          placeholder="このリストに集めたいものを簡単に書きましょう"
          className={fieldClassName}
        />
      </div>
      <div>
        <label
          htmlFor="visibility"
          className="text-sm font-bold text-[#4b4239]"
        >
          公開範囲
        </label>
        <select
          id="visibility"
          name="visibility"
          defaultValue="private"
          className={fieldClassName}
        >
          <option value="private">非公開</option>
          <option value="unlisted">限定公開</option>
          <option value="public">公開</option>
        </select>
      </div>
      <div className="flex flex-col-reverse gap-3 border-t border-[#eee7de] pt-6 sm:flex-row sm:justify-end">
        <Link href="/wishlists" className={buttonClassName("ghost")}>
          キャンセル
        </Link>
        <button
          type="submit"
          disabled={isSubmitting}
          className={buttonClassName("primary")}
        >
          {isSubmitting ? "作成しています…" : "リストを作成"}
        </button>
      </div>
    </form>
  );
}
