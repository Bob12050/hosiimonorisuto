"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { buttonClassName } from "@/components/ui/button";

interface AddItemFormProps {
  wishlistId: string;
}

const fieldClassName =
  "mt-2 min-h-12 w-full rounded-xl border border-[#d8cdbf] bg-white px-3.5 py-3 text-base text-[#403830] outline-none transition placeholder:text-[#aaa096] focus:border-[#b85f45] focus:ring-3 focus:ring-[#efd8cf]";

export function AddItemForm({ wishlistId }: AddItemFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [savedItemName, setSavedItemName] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const itemName = String(formData.get("name") ?? "");

    setIsSubmitting(true);
    setSavedItemName("");

    window.setTimeout(() => {
      setIsSubmitting(false);
      setSavedItemName(itemName);
      form.reset();
    }, 500);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {savedItemName ? (
        <div
          className="rounded-xl border border-[#bdd3c2] bg-[#edf6ef] p-4 text-sm leading-6 text-[#365a40]"
          role="status"
        >
          <p className="font-bold">「{savedItemName}」を追加しました。</p>
          <p>現在はモック処理のため、ページを再読み込みすると元に戻ります。</p>
        </div>
      ) : null}

      <div>
        <label htmlFor="name" className="text-sm font-bold text-[#4b4239]">
          商品名 <span className="text-[#a34731]">必須</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="off"
          placeholder="例：温度調節できる電気ケトル"
          className={fieldClassName}
        />
      </div>

      <div>
        <label
          htmlFor="productUrl"
          className="text-sm font-bold text-[#4b4239]"
        >
          商品URL <span className="text-[#a34731]">必須</span>
        </label>
        <input
          id="productUrl"
          name="productUrl"
          type="url"
          required
          inputMode="url"
          placeholder="https://example.com/product"
          className={fieldClassName}
        />
      </div>

      <div>
        <label
          htmlFor="imageUrl"
          className="text-sm font-bold text-[#4b4239]"
        >
          画像URL
        </label>
        <input
          id="imageUrl"
          name="imageUrl"
          type="url"
          inputMode="url"
          placeholder="https://example.com/image.jpg"
          className={fieldClassName}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="price" className="text-sm font-bold text-[#4b4239]">
            価格（JPY） <span className="text-[#a34731]">必須</span>
          </label>
          <input
            id="price"
            name="price"
            type="number"
            required
            min="0"
            step="1"
            inputMode="numeric"
            placeholder="12000"
            className={fieldClassName}
          />
        </div>
        <div>
          <label
            htmlFor="category"
            className="text-sm font-bold text-[#4b4239]"
          >
            カテゴリー
          </label>
          <input
            id="category"
            name="category"
            type="text"
            autoComplete="off"
            placeholder="例：キッチン"
            className={fieldClassName}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="priority"
            className="text-sm font-bold text-[#4b4239]"
          >
            優先度
          </label>
          <select
            id="priority"
            name="priority"
            defaultValue="medium"
            className={fieldClassName}
          >
            <option value="low">低</option>
            <option value="medium">中</option>
            <option value="high">高</option>
          </select>
        </div>
        <div>
          <label htmlFor="status" className="text-sm font-bold text-[#4b4239]">
            ステータス
          </label>
          <select
            id="status"
            name="status"
            defaultValue="wanted"
            className={fieldClassName}
          >
            <option value="wanted">ほしい</option>
            <option value="planned">購入予定</option>
            <option value="purchased">購入済み</option>
            <option value="received">受取済み</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="note" className="text-sm font-bold text-[#4b4239]">
          メモ
        </label>
        <textarea
          id="note"
          name="note"
          rows={5}
          placeholder="サイズや色、購入前に確認したいことなど"
          className={fieldClassName}
        />
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-[#eee7de] pt-6 sm:flex-row sm:justify-end">
        <Link
          href={`/wishlists/${wishlistId}`}
          className={buttonClassName("ghost", false, "sm:min-w-28")}
        >
          キャンセル
        </Link>
        <button
          type="submit"
          disabled={isSubmitting}
          className={buttonClassName("primary", false, "sm:min-w-40")}
        >
          {isSubmitting ? "追加しています…" : "アイテムを追加"}
        </button>
      </div>
    </form>
  );
}
