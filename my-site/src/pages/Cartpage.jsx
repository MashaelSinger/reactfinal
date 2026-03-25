function Cart({ cart, setCart }) {
  
  const removeItem = (indexToRemove) => {
    const newCart = cart.filter((_, index) => index !== indexToRemove);
    setCart(newCart);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Your Shopping Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul>
          {cart.map((item, index) => (
            <li key={index} style={{ marginBottom: '15px', borderBottom: '1px solid #eee' }}>
              <strong>{item.title}</strong> <br />
              Quantity: {item.quantity} | Price: ${item.price * item.quantity}
              <br />
              <button onClick={() => removeItem(index)} style={{ color: 'red' }}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Cart;