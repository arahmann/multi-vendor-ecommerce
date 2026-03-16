import { Link } from 'react-router-dom';

function Navbar({ cartCount }) {
  return (
    <nav className="bg-indigo-600 text-white py-4 shadow">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">Multi-Vendor Shop</Link>
        
        <div className="space-x-8">
          <Link to="/" className="hover:text-indigo-200">Home</Link>
          <Link to="/cart" className="hover:text-indigo-200">
            Cart ({cartCount})
          </Link>
          <Link to="/login" className="hover:text-indigo-200">Login</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;