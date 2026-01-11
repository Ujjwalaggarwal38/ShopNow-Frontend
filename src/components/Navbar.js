'use client';
import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/Slices/authSlice';
import { selectCartItemsCount } from '../redux/Slices/cartSlice';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const cartCount = useSelector(selectCartItemsCount);

  const handleLogout = () => {
    dispatch(logout());
    router.push('/');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex h-16 items-center justify-between">

      <Link
        href="/"
        className="text-xl font-semibold tracking-tight text-gray-900"
      >
        ShopNow<span className="text-blue-600">+</span>
      </Link>

      <div className="flex items-center gap-6">

        <Link
          href="/"
          className="text-sm font-medium text-gray-600 hover:text-gray-900 transition"
        >
          Products
        </Link>

        {isAuthenticated ? (
          <>
            <Link
              href="/cart"
              className="relative p-2 rounded-full hover:bg-gray-100 transition"
            >
              <svg
                className="w-6 h-6 text-gray-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.8}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>

              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-black text-white text-xs flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            <span className="hidden sm:block text-sm text-gray-600">
              Hi,
            </span>

            <button
              onClick={handleLogout}
              className="text-sm font-medium text-gray-500 hover:text-red-500 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              href="/auth/login"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition"
            >
              Login
            </Link>

            <Link
              href="/auth/register"
              className="text-sm font-medium bg-black text-white px-4 py-2 rounded-full hover:bg-gray-900 transition"
            >
              Sign up
            </Link>
          </>
        )}

      </div>
    </div>
  </div>
</nav>

  );
}