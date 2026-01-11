'use client';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import CartItem from '../../components/CartItem';
import ProtectedRoute from '../../components/ProtectedRoute';
import { selectCartItems, selectCartTotal } from '../../redux/Slices/cartSlice';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';

function CartPage() {
  const router = useRouter();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-md w-full text-center"
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mb-6 flex items-center justify-center w-20 h-20 rounded-full bg-blue-50"
          >
            <ShoppingCart size={36} className="text-blue-600" />
          </motion.div>

          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            Your cart is empty
          </h2>

          <p className="text-gray-600 mb-8 text-sm">
            Looks like you haven’t added anything yet.
            Let’s find something you’ll love.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push("/")}
            className="inline-flex items-center justify-center gap-2
      bg-gradient-to-r from-blue-600 to-blue-700
      text-white px-8 py-3 rounded-xl font-semibold
      hover:from-blue-700 hover:to-blue-800
      shadow-lg transition-all"
          >
            Continue Shopping
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">

      <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-8">
        Shopping Cart
      </h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <div className="lg:col-span-1">

          <div
            className="
          sticky top-24
          bg-white
          border border-gray-200
          rounded-xl
          p-6
        "
          >
            <h2 className="text-lg font-medium text-gray-900 mb-4">
              Order Summary
            </h2>

            <div className="flex justify-between items-center py-4 border-t border-b border-gray-200">
              <span className="text-sm text-gray-600">
                Total Amount
              </span>
              <span className="text-xl font-semibold text-gray-900">
                ₹{total}
              </span>
            </div>

            <button
              onClick={() => router.push("/checkout")}
              className="
            mt-6 w-full h-12
            rounded-lg
            bg-gray-900
            text-white text-sm font-medium
            hover:bg-black
            transition-colors
          "
            >
              Proceed to Checkout
            </button>

            <p className="mt-3 text-xs text-gray-500 text-center">
              Secure checkout · Easy returns
            </p>
          </div>

        </div>
      </div>
    </div>

  );
}

export default function Cart() {
  return (
    <ProtectedRoute>
      <CartPage />
    </ProtectedRoute>
  );
}   