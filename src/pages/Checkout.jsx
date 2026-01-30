import { useSelector } from "react-redux";

const Checkout = () => {
  const items = useSelector((s) => s.cart.items);
  const total = items.reduce((s, i) => s + i.price, 0);

  return (
    <div>
      <h2>Checkout</h2>
      {items.map((i) => (
        <p key={i.id}>
          {i.title} - ₹{i.price}
        </p>
      ))}
      <h3>Total: ₹{total}</h3>
    </div>
  );
};

export default Checkout;
