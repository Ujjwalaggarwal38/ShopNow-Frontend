'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useDispatch } from 'react-redux';
import api from '../../../api/api';
import { addToCart } from '../../../redux/Slices/cartSlice';

export default function ProductDetail() {
  const { id } = useParams(); // ✅ correct way
  const [product, setProduct] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!id) return;

    api.get(`/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!product) return <p className="p-6">Loading...</p>;

  const handleAddToCart = () => {
    dispatch(addToCart(product))
  };

  return (
 <div className="max-w-7xl max-h-screen mx-auto px-4 py-10">
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 p-6 md:p-10">

      <div className="bg-gray-50 rounded-xl flex items-center justify-center p-8">
        <img
          src={product.image}
          alt={product.name}
          className="w-full max-w-sm object-contain transition-transform duration-300 hover:scale-105"
        />
      </div>

      <div className="flex flex-col justify-between">

        <div className="space-y-5">
          <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 tracking-tight">
            {product.name}
          </h1>

          <p className="text-gray-600 leading-relaxed text-base">
            {product.description}
          </p>

          <div className="pt-4">
            <p className="text-3xl font-semibold text-gray-900">
              ₹{product.price}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Inclusive of all taxes
            </p>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-gray-500 pt-4">
            <span>✔ Free Delivery</span>
            <span>✔ Easy 7-day Return</span>
            <span>✔ Secure Payment</span>
          </div>
        </div>

        <div className="pt-8">
          <button
            onClick={handleAddToCart}
            className="w-full bg-black text-white py-4 rounded-xl text-base font-medium 
                       hover:bg-gray-900 transition-all duration-200 active:scale-[0.98]"
          >
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  </div>
</div>

  );
}
