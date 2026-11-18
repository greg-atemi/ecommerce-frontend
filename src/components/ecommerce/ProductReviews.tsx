import { Star } from "lucide-react";
import type { ProductReview } from "@/api/reviewApi";

interface Props {
  reviews: ProductReview[];
  averageRating: number;
  reviewCount: number;
  isLoading: boolean;
  error: string | null;
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

function Stars({ value, className = "h-4 w-4" }: { value: number; className?: string }) {
  return (
      <div className="flex">
        {Array.from({ length: 5 }).map((_, i) => (
            <Star
                key={i}
                className={`${className} ${
                    i < Math.round(value) ? "fill-amber-400 text-amber-400" : "text-muted-foreground"
                }`}
            />
        ))}
      </div>
  );
}

export function ProductReviews({ reviews, averageRating, reviewCount, isLoading, error }: Props) {
  if (isLoading) return <p className="text-sm text-muted-foreground">Loading reviews…</p>;
  if (error) return <p className="text-sm text-destructive">{error}</p>;
  if (reviewCount === 0) {
    return (
        <p className="text-sm text-muted-foreground">
          No reviews yet. Customers can review this product after their order is delivered.
        </p>
    );
  }

  return (
      <div className="max-w-2xl space-y-6">
        {/* Summary */}
        <div className="flex items-center gap-3">
          <span className="text-4xl font-bold tabular-nums">{averageRating.toFixed(1)}</span>
          <div className="space-y-0.5">
            <Stars value={averageRating} className="h-5 w-5" />
            <p className="text-sm text-muted-foreground">
              Based on {reviewCount} review{reviewCount !== 1 && "s"}
            </p>
          </div>
        </div>

        {/* List */}
        <div className="divide-y">
          {reviews.map((r) => (
              <article key={r.id} className="space-y-1.5 py-4 first:pt-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium">{r.author}</span>
                  {r.createdAt && (
                      <time className="text-xs text-muted-foreground" dateTime={r.createdAt}>
                        {formatDate(r.createdAt)}
                      </time>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Stars value={r.rating} />
                  <span className="text-xs text-muted-foreground">Verified purchase</span>
                </div>
                {r.comment && (
                    <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                      {r.comment}
                    </p>
                )}
              </article>
          ))}
        </div>
      </div>
  );
}