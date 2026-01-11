'use client';
import { useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity } from '../redux/Slices/cartSlice';
import toast from 'react-hot-toast';

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  const handleRemove = () => {
    dispatch(removeFromCart(item.id));
    toast.success('Removed from cart');
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity > 0 && newQuantity <= item.stock) {
      dispatch(updateQuantity({ id: item.id, quantity: newQuantity }));
    } else if (newQuantity > item.stock) {
      toast.error(`Only ${item.stock} items available`);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-5 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">

  <div className="flex-shrink-0">
    <img
      src={item.image}
      alt={item.name}
      className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-xl bg-gray-50"
    />
  </div>

  <div className="flex-1 space-y-1">
    <h3 className="text-lg font-semibold text-gray-900 leading-tight">
      {item.name}
    </h3>
    <p className="text-sm text-gray-500">
      {item.category}
    </p>
    <p className="text-base font-medium text-gray-900 mt-1">
      ₹{item.price}
    </p>
  </div>

  <div className="flex items-center justify-between sm:justify-center gap-4">

    <div className="flex items-center gap-3 bg-gray-50 rounded-full px-3 py-1.5 border border-gray-200">
      <button
        onClick={() => handleQuantityChange(item.quantity - 1)}
        className="w-7 h-7 flex items-center justify-center rounded-full 
                   bg-white border border-gray-300 text-gray-700 
                   hover:bg-gray-100 transition"
      >
        −
      </button>

      <span className="min-w-[20px] text-center font-medium text-gray-900">
        {item.quantity}
      </span>

      <button
        onClick={() => handleQuantityChange(item.quantity + 1)}
        className="w-7 h-7 flex items-center justify-center rounded-full 
                   bg-white border border-gray-300 text-gray-700 
                   hover:bg-gray-100 transition"
      >
        +
      </button>
    </div>

  </div>

  <div className="text-right space-y-2 min-w-[110px]">
    <p className="text-lg font-semibold text-gray-900">
      ₹{item.price * item.quantity}
    </p>

    <button
      onClick={handleRemove}
      className="text-sm text-gray-400 hover:text-red-500 transition-colors"
    >
      Remove
    </button>
  </div>

</div>

  );
}