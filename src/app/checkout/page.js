"use client";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import ProtectedRoute from "../../components/ProtectedRoute";
import {
  selectCartItems,
  selectCartTotal,
  verifyCart,
  initiateCheckout,
  confirmPayment,
  clearCart,
  clearCheckoutData,
} from "../../redux/Slices/cartSlice";
import toast from "react-hot-toast";

function CheckoutPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const { isLoading, checkoutSession } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);

  const [shippingInfo, setShippingInfo] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [step, setStep] = useState(1);

  const handleShippingSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(verifyCart(items));

    if (verifyCart.fulfilled.match(result)) {

      setStep(2);
    } else {
      toast.error(result.payload || "Cart verification failed");
    }
  };


  const handlePlaceOrder = async () => {
    const res = await dispatch(initiateCheckout({ items, total }));

    if (initiateCheckout.fulfilled.match(res)) {
      window.open(res.payload.paymentLink, "_blank");
      setStep(3);
    } else {
      toast.error(res.payload || "Failed to initiate payment");
    }
  };

  const handleConfirmPayment = async () => {
    const res = await dispatch(
      confirmPayment({
        checkoutSessionId: checkoutSession.checkoutSessionId,
      })
    );

    if (confirmPayment.fulfilled.match(res)) {
      toast.success("Payment successful");

      dispatch(clearCart());
      dispatch(clearCheckoutData());
      router.replace('/cart')
    } else {
      toast.error(res.payload || "Payment failed");
    }
  };


  if (step === 1) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-8">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-6">
                Shipping Information
              </h2>

              <form onSubmit={handleShippingSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      value={shippingInfo.fullName}
                      onChange={(e) =>
                        setShippingInfo({
                          ...shippingInfo,
                          fullName: e.target.value,
                        })
                      }
                      className={`w-full h-11 px-3 border rounded-md text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-900`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      value={shippingInfo.email}
                      onChange={(e) =>
                        setShippingInfo({
                          ...shippingInfo,
                          email: e.target.value,
                        })
                      }
                      className={`w-full h-11 px-3 border rounded-md text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-900 `}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    required
                    inputMode="numeric"
                    pattern="[0-9]*"
                    minLength={10}
                    maxLength={10}
                    value={shippingInfo.phone}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "");
                      setShippingInfo({ ...shippingInfo, phone: value });
                    }}
                    placeholder="10-digit number"
                    className={`w-full h-11 px-3 border text-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900`}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>
                  <textarea
                    required
                    rows={3}
                    cols={30}
                    value={shippingInfo.address}
                    onChange={(e) =>
                      setShippingInfo({
                        ...shippingInfo,
                        address: e.target.value,
                      })
                    }
                    className={`w-full px-3 py-2 text-gray-700 border rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none`}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      City
                    </label>
                    <input
                      required
                      type="text"
                      value={shippingInfo.city}
                      onChange={(e) =>
                        setShippingInfo({
                          ...shippingInfo,
                          city: e.target.value,
                        })
                      }
                      className={`w-full h-11 px-3 border text-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      State
                    </label>
                    <input
                      required
                      type="text"
                      value={shippingInfo.state}
                      onChange={(e) =>
                        setShippingInfo({
                          ...shippingInfo,
                          state: e.target.value,
                        })
                      }
                      className={`w-full h-11 px-3 border text-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Pincode
                    </label>
                    <input
                      required
                      type="text"
                      minLength={6}
                      maxLength={6}
                      inputMode="number"
                      pattern="[0-9]*"
                      value={shippingInfo.pincode}
                      onChange={(e) => {

                        const value = e.target.value.replace(/\D/g, "");
                        setShippingInfo({
                          ...shippingInfo,
                          pincode: value,
                        })
                      }}
                      className={`w-full h-11 px-3 border text-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900`}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="
              w-full h-12
              rounded-lg
              bg-gray-900
              text-white text-sm font-medium
              hover:bg-black
              transition
            "
                >
                  Continue to Review
                </button>
              </form>
            </div>
          </div>
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">
                Order Summary
              </h2>

              <div className="space-y-3 mb-5">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between text-sm text-gray-700"
                  >
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{total}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
              </div>

              <div className="border-t mt-4 pt-4 flex justify-between items-center">
                <span className="font-medium text-gray-900">Total</span>
                <span className="text-lg font-semibold text-gray-900">
                  ₹{total}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-10">

        <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-8">
          Review Your Order
        </h1>

        <div className="space-y-6">

          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-lg font-medium text-gray-900">
                Shipping Details
              </h2>
              <button
                onClick={() => setStep(1)}
                className="text-sm text-gray-600 hover:text-gray-900 underline"
              >
                Edit
              </button>
            </div>

            <div className="text-sm text-gray-700 space-y-1">
              <p className="font-medium text-gray-900">
                {shippingInfo.fullName}
              </p>
              <p>{shippingInfo.email}</p>
              <p>{shippingInfo.phone}</p>
              <p>{shippingInfo.address}</p>
              <p>
                {shippingInfo.city}, {shippingInfo.state} – {shippingInfo.pincode}
              </p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-5">
              Order Items
            </h2>

            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 pb-4 border-b last:border-b-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-md border"
                  />

                  <div className="flex-1">
                    <p className="font-medium text-gray-900">
                      {item.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      Qty: {item.quantity}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-medium text-gray-900">
                      ₹{item.price * item.quantity}
                    </p>
                    <p className="text-sm text-gray-500">
                      ₹{item.price} each
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">
              Payment Summary
            </h2>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({items.length} items)</span>
                <span>₹{total}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>Free</span>
              </div>
            </div>

            <div className="flex justify-between items-center mt-4 pt-4 border-t">
              <span className="font-medium text-gray-900">
                Total
              </span>
              <span className="text-xl font-semibold text-gray-900">
                ₹{total}
              </span>
            </div>
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={isLoading}
            className="
        w-full h-14
        rounded-xl
        bg-gray-900
        text-white
        text-base font-medium
        hover:bg-black
        transition
        disabled:bg-gray-400
      "
          >
            {isLoading ? "Processing…" : "Place Order & Pay"}
          </button>

          <p className="text-center text-xs text-gray-500">
            Secure payment · No hidden charges
          </p>

        </div>
      </div>

    );
  }

  if (step === 3 && checkoutSession) {
    return (
      <div className="max-w-md mx-auto py-16 text-center">
        <h2 className="text-2xl font-semibold mb-4">Complete Payment</h2>

        <p className="text-gray-600 mb-6">
          A payment window has been opened.
          After completing payment, click below.
        </p>

        <button
          onClick={handleConfirmPayment}
          className="w-full h-12 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          I Have Paid
        </button>
      </div>
    );
  }


  return null;
}

export default function Checkout() {
  return (
    <ProtectedRoute>
      <CheckoutPage />
    </ProtectedRoute>
  );
}
