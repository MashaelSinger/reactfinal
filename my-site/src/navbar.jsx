import { Link } from 'react-router-dom';

function Navbar() {
    const linkStyle = { 
    color: 'white', 
    textDecoration: 'none', 
    fontWeight: 'bold',
    fontSize: '1.2rem'
  };
  return (
    <nav style={{ display: 'flex', gap: '450px', padding: '20px', background: '#b42197' }}>
      <Link build to="/" style={linkStyle}>Home</Link>
      <Link to="/shop"style={linkStyle}>Shop</Link>
      <Link to="/cart"style={linkStyle}>Cart</Link>
    </nav>
  );
}

export default Navbar;