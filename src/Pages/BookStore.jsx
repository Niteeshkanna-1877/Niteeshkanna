import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from "../redux/cartSlice";

export default function BookStore() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems);

  const [books, setBooks] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const [orderData, setOrderData] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "Cash on Delivery",
  });

  useEffect(() => {
    fetch("http://localhost:5000/books")
      .then((res) => res.json())
      .then((data) => setBooks(data))
      .catch((err) => console.log("API Error:", err));
  }, []);

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalQty = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleOrderClick = () => {
    if (cartItems.length === 0) {
      alert("Cart is empty");
      return;
    }

    setShowOrderForm(true);
  };

  const handleConfirmOrder = async () => {
    const finalOrder = {
      customer: orderData,
      items: cartItems,
      totalAmount,
      status: "Order Placed",
      date: new Date().toLocaleString(),
    };

    try {
      await fetch("http://localhost:5000/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(finalOrder),
      });

      dispatch(clearCart());

      setShowConfirm(false);
      setShowOrderForm(false);
      setShowCart(false);

      setOrderData({
        name: "",
        phone: "",
        address: "",
        payment: "Cash on Delivery",
      });

      setSuccessMsg("Order placed successfully.");
    } catch (error) {
      console.log("Order Error:", error);
      alert("Order failed. Check API server.");
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-slate-100 p-3">
      <div className="mx-auto flex h-full max-w-full flex-col gap-3">

        {/* PAGE HEADER */}
        <div className="shrink-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Book Store
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Manage books, cart quantity, and customer orders.
              </p>
            </div>

            <button
              onClick={() => setShowCart(true)}
              className="relative h-[40px] w-[110px] rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100"
            >
              Cart

              <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-slate-700 px-2 text-xs text-white">
                {totalQty}
              </span>
            </button>
          </div>
        </div>

        {/* SUCCESS MESSAGE */}
        {successMsg && (
          <div className="shrink-0 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">
            {successMsg}
          </div>
        )}

        {/* TABLE CONTAINER */}
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* TABLE TITLE */}
          <div className="shrink-0 border-b border-slate-200 px-4 py-3">
            <h2 className="text-base font-bold text-slate-900">
              Available Books
            </h2>

            <p className="text-sm text-slate-500">
              Scroll only inside this table.
            </p>
          </div>

          {/* TABLE SCROLL AREA */}
          <div className="min-h-0 flex-1 overflow-auto">
            <table className="w-full min-w-[900px] text-left">

              <thead className="sticky top-0 z-10 bg-sky-100 text-slate-700 shadow-sm">
                <tr>
                  <th className="p-3 text-sm font-bold">Image</th>
                  <th className="p-3 text-sm font-bold">Title</th>
                  <th className="p-3 text-sm font-bold">Author</th>
                  <th className="p-3 text-sm font-bold">Category</th>
                  <th className="p-3 text-sm font-bold">Price</th>
                  <th className="p-3 text-sm font-bold">Stock</th>
                  <th className="p-3 text-sm font-bold">Rating</th>
                  <th className="p-3 text-sm font-bold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 bg-white">
                {books.map((book) => {
                  const cartBook = cartItems.find(
                    (item) => item.id === book.id
                  );

                  return (
                    <tr
                      key={book.id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="p-3">
                        <img
                          src={book.image}
                          alt={book.title}
                          className="h-14 w-14 rounded-xl border border-slate-200 bg-slate-50 object-contain p-1"
                        />
                      </td>

                      <td className="p-3">
                        <p className="max-w-[180px] truncate text-sm font-semibold text-slate-900">
                          {book.title}
                        </p>
                      </td>

                      <td className="p-3 text-sm text-slate-600">
                        {book.author}
                      </td>

                      <td className="p-3">
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                          {book.category}
                        </span>
                      </td>

                      <td className="p-3 text-sm font-bold text-slate-900">
                        ₹{book.price}
                      </td>

                      <td className="p-3 text-sm text-slate-600">
                        {book.stock}
                      </td>

                      <td className="p-3 text-sm text-slate-600">
                        ⭐ {book.rating}
                      </td>

                      <td className="p-3">
                        {cartBook ? (
                          <div className="flex h-[38px] w-[110px] overflow-hidden rounded-xl border border-slate-300 bg-white">
                            <button
                              onClick={() =>
                                dispatch(decreaseQuantity(book.id))
                              }
                              className="flex w-[36px] items-center justify-center text-lg font-bold text-slate-700 hover:bg-slate-100"
                            >
                              -
                            </button>

                            <div className="flex flex-1 items-center justify-center border-x border-slate-200 bg-slate-50 text-sm font-semibold">
                              {cartBook.quantity}
                            </div>

                            <button
                              onClick={() =>
                                dispatch(increaseQuantity(book.id))
                              }
                              className="flex w-[36px] items-center justify-center text-lg font-bold text-slate-700 hover:bg-slate-100"
                            >
                              +
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => dispatch(addToCart(book))}
                            className="h-[38px] w-[110px] rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                          >
                            Add Cart
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* CART SIDEBAR */}
        {showCart && (
          <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-sm">
            <div className="h-full w-full max-w-sm overflow-y-auto bg-white shadow-2xl">

              <div className="sticky top-0 z-10 border-b border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      My Cart
                    </h2>

                    <p className="text-sm text-slate-500">
                      {totalQty} item(s) selected
                    </p>
                  </div>

                  <button
                    onClick={() => setShowCart(false)}
                    className="h-9 w-9 rounded-xl border border-slate-300 text-slate-600 transition hover:bg-slate-100"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="p-4">
                {cartItems.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
                    Cart is empty.
                  </div>
                ) : (
                  <>
                    <div className="space-y-4">
                      {cartItems.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                        >
                          <div className="flex gap-3">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="h-14 w-14 rounded-xl border border-slate-200 bg-slate-50 object-contain p-1"
                            />

                            <div className="flex-1">
                              <h3 className="text-sm font-semibold text-slate-900">
                                {item.title}
                              </h3>

                              <p className="mt-1 text-sm text-slate-500">
                                ₹{item.price} × {item.quantity}
                              </p>

                              <div className="mt-3 flex h-[34px] w-[100px] overflow-hidden rounded-lg border border-slate-300 bg-white">
                                <button
                                  onClick={() =>
                                    dispatch(decreaseQuantity(item.id))
                                  }
                                  className="flex w-[34px] items-center justify-center text-lg font-semibold text-slate-700 hover:bg-slate-100"
                                >
                                  -
                                </button>

                                <div className="flex flex-1 items-center justify-center border-x border-slate-200 bg-slate-50 text-sm font-semibold">
                                  {item.quantity}
                                </div>

                                <button
                                  onClick={() =>
                                    dispatch(increaseQuantity(item.id))
                                  }
                                  className="flex w-[34px] items-center justify-center text-lg font-semibold text-slate-700 hover:bg-slate-100"
                                >
                                  +
                                </button>
                              </div>
                            </div>

                            <div className="flex flex-col items-end justify-between">
                              <button
                                onClick={() =>
                                  dispatch(removeFromCart(item.id))
                                }
                                className="text-xs font-semibold text-slate-500 hover:text-red-600"
                              >
                                Remove
                              </button>

                              <p className="font-bold text-slate-900">
                                ₹{item.price * item.quantity}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-600">
                          Total Amount
                        </span>

                        <span className="text-2xl font-bold text-slate-900">
                          ₹{totalAmount}
                        </span>
                      </div>

                      <button
                        onClick={handleOrderClick}
                        className="mt-4 h-[42px] w-full rounded-xl bg-slate-900 text-sm font-semibold text-white transition hover:bg-slate-700"
                      >
                        Order Now
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ORDER FORM */}
        {showOrderForm && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
              <h2 className="text-2xl font-bold text-slate-900">
                Order Details
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Enter customer delivery information.
              </p>

              <div className="mt-5 space-y-4">
                <input
                  type="text"
                  placeholder="Customer Name"
                  value={orderData.name}
                  onChange={(e) =>
                    setOrderData({
                      ...orderData,
                      name: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:border-slate-700"
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={orderData.phone}
                  onChange={(e) =>
                    setOrderData({
                      ...orderData,
                      phone: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:border-slate-700"
                />

                <textarea
                  rows="3"
                  placeholder="Delivery Address"
                  value={orderData.address}
                  onChange={(e) =>
                    setOrderData({
                      ...orderData,
                      address: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:border-slate-700"
                />

                <select
                  value={orderData.payment}
                  onChange={(e) =>
                    setOrderData({
                      ...orderData,
                      payment: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:border-slate-700"
                >
                  <option>Cash on Delivery</option>
                  <option>UPI Payment</option>
                </select>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setShowOrderForm(false)}
                  className="h-[44px] w-full rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  Cancel
                </button>

                <button
                  onClick={() => {
                    if (
                      !orderData.name ||
                      !orderData.phone ||
                      !orderData.address
                    ) {
                      alert("Please fill all details");
                      return;
                    }

                    setShowConfirm(true);
                  }}
                  className="h-[44px] w-full rounded-xl bg-slate-900 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}

        {/* CONFIRM POPUP */}
        {showConfirm && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
            <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl">
              <h2 className="text-2xl font-bold text-slate-900">
                Confirm Order?
              </h2>

              <p className="mt-3 text-sm text-slate-500">
                Total amount to be placed
              </p>

              <p className="mt-2 text-3xl font-bold text-slate-900">
                ₹{totalAmount}
              </p>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setShowConfirm(false)}
                  className="h-[44px] w-full rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  No
                </button>

                <button
                  onClick={handleConfirmOrder}
                  className="h-[44px] w-full rounded-xl bg-slate-900 text-sm font-semibold text-white hover:bg-slate-700"
                >
                  Place Order
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}