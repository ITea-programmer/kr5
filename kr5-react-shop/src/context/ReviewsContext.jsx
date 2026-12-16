import { createContext, useContext, useEffect, useState } from 'react';

const ReviewsContext = createContext(null);
const STORAGE_KEY = 'kr5-reviews';

export function ReviewsProvider({ children }) {
  const [reviews, setReviews] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  }, [reviews]);

  const addReview = ({ productId, productTitle, name, rating, text }) => {
    const review = {
      id: 'rev-' + Date.now(),
      productId,
      productTitle,
      name,
      rating,
      text,
      createdAt: new Date().toISOString(),
    };
    setReviews((prev) => [review, ...prev]);
    return review;
  };

  const reviewsByProduct = (productId) =>
    reviews.filter((r) => r.productId === productId);

  const averageRating = (productId) => {
    const list = reviewsByProduct(productId);
    if (!list.length) return null;
    return (list.reduce((s, r) => s + r.rating, 0) / list.length).toFixed(1);
  };

  return (
    <ReviewsContext.Provider value={{ reviews, addReview, reviewsByProduct, averageRating }}>
      {children}
    </ReviewsContext.Provider>
  );
}

export const useReviews = () => useContext(ReviewsContext);