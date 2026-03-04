"use client";

import { useTransition, useRef, useState, useEffect } from "react";
import { addWish } from "@/app/actions";

// March 6, 2026 4:00 PM IST is 2026-03-06T16:00:00+05:30
const DEADLINE = new Date("2026-03-06T16:00:00+05:30").getTime();

export default function WishForm() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPastDeadline, setIsPastDeadline] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isPending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    setIsMounted(true);
    const checkDeadline = () => {
      const now = new Date().getTime();
      setIsPastDeadline(now >= DEADLINE);
    };

    checkDeadline();
    // Check every minute just in case they leave the page open
    const interval = setInterval(checkDeadline, 60000);
    return () => clearInterval(interval);
  }, []);

  // Avoid hydration mismatch by not rendering the time-dependent UI until mounted on client
  if (!isMounted) return null;

  if (isPastDeadline) {
    return (
      <div className="flex justify-center mb-12">
        <div className="glass px-8 py-4 rounded-full border border-(--primary) text-(--primary) font-medium style-inter opacity-80 backdrop-blur-md">
          🔒 Wish collection is now closed. Thank you!
        </div>
      </div>
    );
  }

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const result = await addWish(formData);
      if (result.success) {
        formRef.current?.reset();
        setIsExpanded(false);
      } else {
        alert(result.error);
      }
    });
  };

  if (!isExpanded) {
    return (
      <div className="flex justify-center mb-8">
        <button
          onClick={() => setIsExpanded(true)}
          className="py-4 px-10 rounded-full bg-linear-to-r from-(--primary) to-(--secondary) text-white font-bold text-xl hover:opacity-90 transition-all transform hover:scale-[1.05] active:scale-[0.95] shadow-2xl shadow-(--primary)/40 style-outfit flex items-center gap-3"
        >
          ✨ Leave a Wish
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      action={handleSubmit}
      className="glass p-8 rounded-3xl w-full max-w-lg mx-auto transform transition-all hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:hover:shadow-[0_20px_50px_rgba(255,255,255,0.05)] border-t-[white/40] border-l-[white/40] mb-8"
    >
      <h2 className="text-2xl font-bold mb-6 text-center title-gradient pb-1 style-outfit tracking-tight">
        ✨ Leave a Wish ✨
      </h2>

      <div className="space-y-5">
        <div>
          <label
            htmlFor="authorName"
            className="block text-sm font-semibold mb-2 opacity-80 pl-1 style-inter"
          >
            Your Name
          </label>
          <input
            type="text"
            id="authorName"
            name="authorName"
            required
            className="w-full px-5 py-3 rounded-xl bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-black/5 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-(--primary) focus:border-transparent transition-all placeholder:text-black/30 dark:placeholder:text-white/30 style-inter"
            placeholder="How Varsha knows you..."
            disabled={isPending}
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-semibold mb-2 opacity-80 pl-1 style-inter"
          >
            Your Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            className="w-full px-5 py-4 rounded-xl bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-black/5 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-(--primary) focus:border-transparent transition-all resize-none placeholder:text-black/30 dark:placeholder:text-white/30 style-inter"
            placeholder="Farewell, good luck, inside jokes..."
            disabled={isPending}
          />
        </div>

        <div className="flex gap-4 mt-6">
          <button
            type="button"
            onClick={() => setIsExpanded(false)}
            disabled={isPending}
            className="w-1/3 py-4 px-6 rounded-xl bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 font-bold text-lg transition-all disabled:opacity-50 style-outfit"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="w-2/3 py-4 px-6 rounded-xl bg-linear-to-r from-(--primary) to-(--secondary) text-white font-bold text-lg hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:hover:scale-100 shadow-lg shadow-(--primary)/30 style-outfit"
          >
            {isPending ? "Sending... 💖" : "Post Wish 🚀"}
          </button>
        </div>
      </div>
    </form>
  );
}
