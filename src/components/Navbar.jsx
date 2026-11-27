import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { data: cartData } = useCart();
  const { data: wishlistData } = useWishlist();
  const navigate = useNavigate();

  const cartCount = cartData?.numOfCartItems || 0;
  const wishlistCount = wishlistData?.count || 0;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition ${
      isActive ? 'text-brand-600' : 'text-gray-600 hover:text-brand-600'
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b bg-white shadow-sm">
      <div className="container-x flex min-h-16 flex-wrap items-center justify-between gap-4 py-3">
        <Link to="/" className="text-2xl font-extrabold text-brand-600">
          FreshCart
        </Link>

        <div className="flex flex-wrap items-center gap-4">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/products" className={linkClass}>Products</NavLink>
          <NavLink to="/categories" className={linkClass}>Categories</NavLink>
          <NavLink to="/brands" className={linkClass}>Brands</NavLink>

          {user && (
            <>
              <NavLink to="/wishlist" className={linkClass}>
                Wishlist ({wishlistCount})
              </NavLink>
              <NavLink to="/cart" className={linkClass}>
                Cart ({cartCount})
              </NavLink>
              <NavLink to="/allorders" className={linkClass}>Orders</NavLink>
            </>
          )}
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden text-sm text-gray-600 sm:inline">
                Hello, {user.name || 'User'}
              </span>
              <button onClick={handleLogout} className="text-sm font-semibold text-red-600">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-gray-600">Login</Link>
              <Link to="/register" className="btn-primary text-sm">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}