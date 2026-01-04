import { useStore } from "../store/useStore";

export default function Cart() {
  const cart = useStore((state) => state.cart);
  const removeFromCart = useStore((state) => state.removeFromCart);

  if (cart.length === 0) return <h2>Cart is empty</h2>;

  return (
    <div>
      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <h4>{item.title}</h4>
          <p>${item.price}</p>
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}
