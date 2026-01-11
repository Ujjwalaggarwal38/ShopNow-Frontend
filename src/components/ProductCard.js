'use client';
import Link from 'next/link';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/Slices/cartSlice';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    toast.success('Added to cart!');
  };

  return (
  <Link href={`/products/${product.id}`} className="group">
  <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden 
                  shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer">

    <div className="relative aspect-square bg-gray-50 overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-full object-cover 
                   transition-transform duration-300 group-hover:scale-105"
      />

      {product.stock < 10 && (
        <span className="absolute top-3 right-3 bg-black text-white text-xs px-3 py-1 rounded-full">
          Low stock
        </span>
      )}
    </div>

    <div className="p-4 space-y-3">

      <h3 className="text-base font-semibold text-gray-900 leading-tight line-clamp-1">
        {product.name}
      </h3>

      <p className="text-sm text-gray-600 line-clamp-2">
        {product.description}
      </p>

      <div className="flex items-center gap-2 text-sm">
        <span className="flex items-center gap-1 text-yellow-500">
          ★ <span className="text-gray-700">{product.rating}</span>
        </span>
        <span className="text-gray-400">•</span>
        <span className="text-gray-500">{product.category}</span>
      </div>

      <div className="flex items-center justify-between pt-2">

        <div>
          <p className="text-lg font-semibold text-gray-900">
            ₹{product.price}
          </p>
          <p className="text-xs text-gray-500">
            {product.stock} available
          </p>
        </div>

        <button
          onClick={(e) => {
            e.preventDefault();
            handleAddToCart();
          }}
          className="px-4 py-2 text-sm font-medium rounded-full 
                     bg-black text-white hover:bg-gray-900 
                     transition active:scale-95"
        >
          Add
        </button>

      </div>
    </div>
  </div>
</Link>

  );
}
