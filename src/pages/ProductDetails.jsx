
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import ProductReviews from "../components/ProductReviews";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();

  useEffect(() => {
    setLoading(true);
    setError("");

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Product not found");
        }
        return response.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load product details.");
        setLoading(false);
      });
  }, [id]);

  function handleBuyNow() {
    addToCart(product);
    navigate("/cart");
  }

  async function handleShare() {
    const productLink = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: product.title,
          text: "Check out this product!",
          url: productLink
        });
      } else {
        await navigator.clipboard.writeText(productLink);
        alert("Product link copied!");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        alert("Unable to share this product.");
      }
    }
  }

  if (loading) {
    return <h2 className="message">Loading product...</h2>;
  }

  if (error) {
    return <h2 className="message">{error}</h2>;
  }

  return (
    <div className="product-details">

      <img
        src={product.image}
        alt={product.title}
        width="200"
      />

      <h1>{product.title}</h1>

      <h2>${product.price.toFixed(2)}</h2>

      <p>{product.description}</p>

      <p>Category: {product.category}</p>

      <p>Rating: {product.rating.rate} / 5</p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>

      <button onClick={() => addToWishlist(product)}>
        Add to Wishlist
      </button>

      <button onClick={handleBuyNow}>
        Buy Now
      </button>

      <button onClick={handleShare}>
        Share Product
      </button>

      <button onClick={() => navigate("/")}>
        Back to Shopping
      </button>

      <ProductReviews />

    </div>
  );
}

export default ProductDetails;
