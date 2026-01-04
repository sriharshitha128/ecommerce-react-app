export default function Checkout() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Order Placed Successfully!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input required placeholder="Name" />
      <input required placeholder="Address" />
      <input required placeholder="Card Number" />
      <button type="submit">Place Order</button>
    </form>
  );
}
