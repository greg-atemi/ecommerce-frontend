// import api from "@/api/axios"; // ← same client as orderApi
import { apiClient } from "./client";

export interface OrderItemReview {
    id: number;
    rating: number;
    comment: string | null;
    anonymous: boolean;
}

export interface ReviewPayload {
    rating: number;
    comment?: string;
    anonymous: boolean;
}

export interface ProductReview {
    id: number;
    author: string;            // "Anonymous" when the reviewer chose that
    rating: number;
    comment: string | null;
    createdAt: string | null;
}

export interface ProductReviewsResponse {
    averageRating: number;
    reviewCount: number;
    reviews: ProductReview[];
}

export const reviewApi = {
    create: (orderItemId: number, payload: ReviewPayload) =>
        apiClient.post<OrderItemReview>(`/api/order-items/${orderItemId}/review`, payload),

    update: (orderItemId: number, payload: ReviewPayload) =>
        apiClient.put<OrderItemReview>(`/api/order-items/${orderItemId}/review`, payload),

    getForProduct: (productId: string | number) =>
        apiClient.get<ProductReviewsResponse>(`/api/products/${productId}/reviews`),
};