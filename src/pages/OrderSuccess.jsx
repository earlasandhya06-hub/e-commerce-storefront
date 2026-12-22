
import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <div className="order-success">
      <h1>Order Placed Successfully!</h1>

      <h2>Thank You for Shopping with ShopEasy!</h2>

      <p>Your order has been completed successfully.</p>

      <Link to="/">
        <button>Continue Shopping</button>
      </Link>
    </div>
  );
}

export default OrderSuccess;
