type Review = {
    id: string;
    rating: number;
    comment: string;
    created_at: string;
  };
  
  export function ReviewsSection({
    reviews,
    errorMsg,
  }: {
    reviews: Review[];
    errorMsg?: string | null;
  }) {
    return (
      <section className="mx-auto max-w-5xl px-5 py-16">
        <h2 className="font-serif text-3xl leading-snug text-center">
          আমাদের সম্পর্কে যা বলছেন
        </h2>
  
        {errorMsg && (
          <p className="mt-6 text-center text-sm text-red-500">Error: {errorMsg}</p>
        )}
        {!errorMsg && reviews.length === 0 && (
          <p className="mt-6 text-center text-sm">এখনো কোনো রিভিউ নেই।</p>
        )}
  
  <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r) => (
            <figure key={r.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <div className="text-lg text-yellow-400">
                {"★".repeat(r.rating)}
                <span className="opacity-20">{"★".repeat(5 - r.rating)}</span>
              </div>
              <blockquote className="mt-3 text-[15px] leading-relaxed whitespace-pre-wrap">
                {r.comment}
              </blockquote>
              <figcaption className="mt-4 text-xs opacity-60">একজন ব্যবহারকারী</figcaption>
            </figure>
          ))}
        </div>
      </section>
    );
  }