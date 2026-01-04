import { Link } from "react-router-dom";
import { useStore } from "../store/useStore";

export default function ProductCard({ product }) {
  const addToCart = useStore((state) => state.addToCart);

  return (
    <div className="card">
      <img src={product.image} />
      <h3>{product.title}</h3>
      <p>${product.price}</p>

      <button onClick={() => addToCart(product)}>Add to Cart</button>
      <Link to={`/product/${product.id}`}>View</Link>
    </div>
  );
}
