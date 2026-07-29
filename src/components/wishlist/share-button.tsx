"use client";

import { useState } from "react";
import { buttonClassName } from "@/components/ui/button";

export function ShareButton() {
  const [message, setMessage] = useState("");

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMessage("URLをコピーしました");
    } catch {
      setMessage("URLをコピーできませんでした");
    }
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleShare}
        className={buttonClassName("secondary")}
        aria-describedby="share-status"
      >
        <span aria-hidden="true">↗</span>
        共有
      </button>
      <span
        id="share-status"
        role="status"
        className="absolute right-0 top-full mt-2 whitespace-nowrap text-xs font-bold text-[#5f755f]"
      >
        {message}
      </span>
    </div>
  );
}
