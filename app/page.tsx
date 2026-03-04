import { getWishes } from "./actions";
import WishCard from "./components/WishCard";
import WishForm from "./components/WishForm";

// Force dynamic page rendering so we always see new wishes
export const dynamic = "force-dynamic";

export default async function Home() {
  const wishes = await getWishes();

  return (
    <main className="min-h-screen relative overflow-hidden pb-32">
      {/* Decorative blurred background blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-(--primary) rounded-full mix-blend-multiply filter blur-[128px] opacity-40 animate-blob pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-(--accent) rounded-full mix-blend-multiply filter blur-[128px] opacity-40 animate-blob animation-delay-2000 pointer-events-none"></div>
      <div className="absolute -bottom-32 left-32 w-96 h-96 bg-(--secondary) rounded-full mix-blend-multiply filter blur-[128px] opacity-40 animate-blob animation-delay-4000 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 relative z-10">
        <header className="text-center mb-16 space-y-6">
          <h1 className="text-6xl md:text-8xl font-black mb-4 tracking-tighter title-gradient style-outfit drop-shadow-sm">
            Farewell, Varsha!
          </h1>
          <p className="text-xl md:text-2xl opacity-80 max-w-2xl mx-auto font-medium leading-relaxed style-inter">
            Thank you for everything. Leave a wish, share a memory, and let's
            make this unforgettable. 🎈
          </p>
        </header>

        <section className="mb-24 relative z-20">
          <WishForm />
        </section>

        <section className="relative z-10">
          <div className="mb-12 flex items-center justify-between border-b pb-4 border-black/10 dark:border-white/10">
            <h2 className="text-3xl font-bold style-outfit title-gradient">
              Wall of Wishes ({wishes.length})
            </h2>
          </div>

          {wishes.length === 0 ? (
            <div className="text-center py-24 glass rounded-3xl mx-auto max-w-2xl">
              <p className="text-2xl font-medium opacity-60 mb-4">
                No wishes yet! 🙈
              </p>
              <p className="text-lg opacity-50">
                Be the first to leave one above.
              </p>
            </div>
          ) : (
            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 pb-12">
              {wishes.map((wish) => (
                <WishCard key={wish.id} wish={wish} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
