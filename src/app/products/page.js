'use client';
import { useEffect, useState } from 'react';
import api from '../../api/api';
import ProductCard from '../../components/ProductCard';
import toast from 'react-hot-toast';
import { Search, SlidersHorizontal } from 'lucide-react';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const categories = ['all', 'Electronics', 'Sports', 'Home', 'Accessories'];

  useEffect(() => {
    fetchProducts();
  }, [category, search]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = {};
      if (category !== 'all') params.category = category;
      if (search) params.search = search;
      const response = await api.get('/products', { params });
      setProducts(response.data.products);
    } catch (error) {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }   
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        <div className="mb-14 max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">

            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 
                       rounded-2xl shadow-sm text-gray-900 placeholder-gray-400
                       focus:outline-none focus:ring-2 focus:ring-gray-900 
                       hover:shadow-md transition"
              />
            </div>

            <div className="relative sm:w-64">
              <SlidersHorizontal className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full pl-12 pr-12 py-4 bg-white border border-gray-200 
               rounded-2xl shadow-sm text-gray-900 cursor-pointer
               appearance-none focus:outline-none focus:ring-2 
               focus:ring-gray-900 hover:shadow-md transition
               text-sm font-medium"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === "all"
                        ? "All Categories"
                        : cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </option>
                  ))}
                </select>

                <svg
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 
               w-4 h-4 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>

            </div>

          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <div className="h-72 bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse" />
                <div className="p-6 space-y-4">
                  <div className="h-3 bg-gray-200 rounded-full w-1/4 animate-pulse" />
                  <div className="h-5 bg-gray-200 rounded-full animate-pulse" />
                  <div className="h-4 bg-gray-200 rounded-full w-3/4 animate-pulse" />
                  <div className="flex justify-between items-center pt-2">
                    <div className="h-6 bg-gray-200 rounded-full w-1/3 animate-pulse" />
                    <div className="h-10 bg-gray-200 rounded-full w-20 animate-pulse" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-28">
            <div className="inline-flex items-center justify-center w-24 h-24 
                        bg-gray-100 rounded-full mb-6">
              <Search className="w-10 h-10 text-gray-400" />
            </div>

            <h3 className="text-2xl font-semibold text-gray-900 mb-3">
              No products found
            </h3>

            <p className="text-gray-600 max-w-md mx-auto">
              Try refining your search or selecting a different category to explore
              more options.
            </p>
          </div>
        )}
      </div>
    </div>


  );
}
