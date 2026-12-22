
import { useState, useEffect } from "react";

function ProductReviews() {
  const [name, setName] = useState("");
  const [rating, setRating] = useState("5");
  const [review, setReview] = useState("");

  const [reviews, setReviews] = useState(() => {
    try {
      const savedReviews = localStorage.getItem("productReviews");
      return savedReviews ? JSON.parse(savedReviews) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "productReviews",
      JSON.stringify(reviews)
    );
  }, [reviews]);

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim() || !review.trim()) {
      alert("Please enter your name and review.");
      return;
    }

    const newReview = {
      id: Date.now(),
      name: name.trim(),
      rating,
      review: review.trim()
    };

    setReviews((previous) => [...previous, newReview]);

    setName("");
    setRating("5");
    setReview("");
  }

  function deleteReview(reviewId) {
    setReviews((previous) =>
      previous.filter((item) => item.id !== reviewId)
    );
  }

  return (
    <div className="reviews-section">
      <h2>Customer Reviews</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        >
          <option value="5">5 Stars</option>
          <option value="4">4 Stars</option>
          <option value="3">3 Stars</option>
          <option value="2">2 Stars</option>
          <option value="1">1 Star</option>
        </select>

        <textarea
          placeholder="Write your review"
          value={review}
          onChange={(e) => setReview(e.target.value)}
        />

        <button type="submit">
          Submit Review
        </button>
      </form>

      <h3>All Reviews</h3>

      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        reviews.map((item) => (
          <div key={item.id} className="review-card">
            <h3>{item.name}</h3>

            <p>Rating: {item.rating} / 5</p>

            <p>{item.review}</p>

            <button onClick={() => deleteReview(item.id)}>
              Delete Review
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default ProductReviews;
