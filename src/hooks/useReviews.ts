import { useEffect, useState } from "react";
import { reviewApi, type ProductReviewsResponse } from "@/api/reviewApi";

const EMPTY: ProductReviewsResponse = { averageRating: 0, reviewCount: 0, reviews: [] };

export function useReviews(productId: string | number) {
  const [data, setData] = useState<ProductReviewsResponse>(EMPTY);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!productId) return;
    let cancelled = false;
    setIsLoading(true);
    setError(null);

    reviewApi
        .getForProduct(productId)
        .then(({ data }) => { if (!cancelled) setData(data); })
        .catch(() => { if (!cancelled) setError("Could not load reviews."); })
        .finally(() => { if (!cancelled) setIsLoading(false); });

    return () => { cancelled = true; };
  }, [productId]);

  return { ...data, isLoading, error };
}