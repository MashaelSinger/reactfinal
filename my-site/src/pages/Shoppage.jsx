import { useState, useEffect } from 'react';

function Shop({ addToCart }) {
  const [products, setProducts] = useState([]);
//-------------------fetching fake api--------------####important###--------
  useEffect(() => {
    fetch("https://fakestoreapi.com/products/category/women's clothing")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
      });
  }, []);

  return (
    <div style={{ padding: '30px' }}>
      <h1 style={{ color: '#d63384' }}>Women's Pajamas</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
        {products.map((item) => (
          <ProductCard key={item.id} item={item} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}

function ProductCard({ item, addToCart }) {
  const [quantity, setQuantity] = useState(1);

  const increment = () => setQuantity(prev => prev + 1);
  const decrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <div style={{ border: '1px solid #d63384', padding: '15px', borderRadius: '12px', textAlign: 'center' }}>
      <img src={item.image} alt={item.title} style={{ width: '100%', height: '150px', objectFit: 'contain' }} />
      
      {}
      <h3 style={{ fontSize: '1rem' }}>{item.title}</h3>
      <p style={{ fontWeight: 'bold' }}>${item.price}</p>
      
      <div style={{ marginBottom: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '5px' }}>
        <button onClick={decrement}>-</button>
        <input 
          type="number" 
          value={quantity} 
          readOnly 
          style={{ width: '40px', textAlign: 'center' }}
        />
        <button onClick={increment}>+</button>
      </div>

      <button 
        onClick={() => addToCart(item, quantity)}
        style={{ backgroundColor: '#d63384', color: 'white', border: 'none', padding: '10px', borderRadius: '5px', cursor: 'pointer' }}
      >
        Add To Cart
      </button>
    </div>
  );
}

export default Shop;