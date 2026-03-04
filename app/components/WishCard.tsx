"use client";

import { useTransition } from "react";
import { Heart } from "lucide-react";
import { Wish, likeWish } from "@/app/actions";

export default function WishCard({ wish }: { wish: Wish }) {
  const [isPending, startTransition] = useTransition();

  const handleLike = () => {
    if (isPending) return;
    startTransition(async () => {
      const result = await likeWish(wish.id);
      if (result && !result.success && result.error) {
        alert(result.error);
      }
    });
  };

  // Format date to be more readable
  const formattedDate = new Date(wish.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="glass rounded-2xl p-6 flex flex-col gap-4 transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl h-full break-inside-avoid mb-6">
      <p className="text-lg leading-relaxed font-medium style-inter whitespace-pre-wrap grow">
        "{wish.message}"
      </p>

      <div className="flex items-center justify-between mt-2 pt-4 border-t border-black/10 dark:border-white/10">
        <div className="flex flex-col">
          <span className="font-bold text-(--accent) style-outfit">
            — {wish.authorName}
          </span>
          <span className="text-xs opacity-60 mt-1">{formattedDate}</span>
        </div>

        <button
          onClick={handleLike}
          disabled={isPending}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/5 hover:bg-(--primary) hover:text-white dark:bg-white/10 dark:hover:bg-(--primary) transition-colors duration-200 group active:scale-95 disabled:opacity-50"
          aria-label="Like wish"
        >
          <Heart
            className={`w-5 h-5 transition-transform duration-300 ${wish.likes > 0 ? "fill-(--primary) text-(--primary) group-hover:fill-white group-hover:text-white" : "text-gray-500 group-hover:text-white"}`}
          />
          <span className="font-semibold text-sm mr-1">{wish.likes}</span>
        </button>
      </div>
    </div>
  );
}
