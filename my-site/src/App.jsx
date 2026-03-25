import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Navbar from './navbar.jsx';
import Home from './pages/HomePage.jsx';
import Shop from './pages/Shoppage.jsx';
import Cart from './pages/Cartpage.jsx';

function App() {
  const [cart, setCart] = useState([]);

  //-----------adding items to the cart-----------//
  const addToCart = (product, quantity) => {
    const newItem = { ...product, quantity: Number(quantity) };
    setCart([...cart, newItem]);
    alert("Added to cart!");
  };

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop addToCart={addToCart} />} />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
      </Routes>
    </BrowserRouter>
    
    
  );
}

export default App;