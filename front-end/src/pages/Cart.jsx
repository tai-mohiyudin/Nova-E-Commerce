import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const body = { fontFamily: "'Figtree', sans-serif" };
const display = "font-['Bricolage_Grotesque',sans-serif] tracking-tight";
const ring =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2A2B]";
const tints = ["#DCEBE2", "#FBEFC8", "#DCEAF7", "#FADFD8"];

function Cart() {
  const [cart, setCart] = useState([]);

  const loadCart = () => {
    const data = JSON.parse(localStorage.getItem("cart") || "[]");

    setCart(data);
  };

  useEffect(() => {
    loadCart();

    window.addEventListener("cartUpdated", loadCart);

    return () => {
      window.removeEventListener("cartUpdated", loadCart);
    };
  }, []);

  const removeFromCart = (id) => {
    const newCart = cart.filter((item) => item._id !== id);

    localStorage.setItem("cart", JSON.stringify(newCart));

    setCart(newCart);

    window.dispatchEvent(new Event("cartUpdated"));
  };

  const clearCart = () => {
    localStorage.removeItem("cart");

    setCart([]);

    window.dispatchEvent(new Event("cartUpdated"));
  };

  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);

  if (cart.length === 0) {
    return (
      <main
        className="flex min-h-[80vh] items-center justify-center bg-[#EEF4F0] px-6 text-[#0E2A2B]"
        style={body}
      >
        <div className="max-w-md rounded-[2.5rem] bg-white p-12 text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#FBEFC8]">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </div>

          <h1 className={`${display} mt-6 text-3xl font-bold`}>
            Your cart is empty
          </h1>

          <Link
            to="/products"
            className={`mt-8 inline-block rounded-2xl bg-[#0E2A2B] px-8 py-4 font-semibold text-white transition-colors hover:bg-[#1F4A4C] ${ring}`}
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#EEF4F0] text-[#0E2A2B]" style={body}>
      <section className="mx-auto max-w-6xl px-3 pb-20 pt-10 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className={`${display} text-5xl font-extrabold sm:text-6xl`}>
            Cart
            <span className="ml-3 align-middle text-2xl font-bold text-[#4F6667]">
              ({cart.length})
            </span>
          </h1>

          <button
            onClick={clearCart}
            className={`min-h-11 rounded-2xl bg-white px-5 text-sm font-semibold text-[#B3261E] transition-colors hover:bg-[#FADFD8] ${ring}`}
          >
            Clear Cart
          </button>
        </div>

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
          {/* CART PRODUCTS */}

          <div className="space-y-3">
            {cart.map((product, i) => (
              <div
                key={product._id}
                className="flex items-center gap-4 rounded-3xl bg-white p-3 pr-5"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-24 w-24 shrink-0 rounded-2xl object-contain p-2 mix-blend-multiply sm:h-28 sm:w-28"
                  style={{ backgroundColor: tints[i % tints.length] }}
                />

                <div className="min-w-0 flex-1">
                  <h2
                    className={`${display} line-clamp-1 text-lg font-semibold sm:text-xl`}
                  >
                    {product.name}
                  </h2>

                  <p className="mt-1 line-clamp-1 text-sm text-[#4F6667]">
                    {product.description}
                  </p>

                  <button
                    onClick={() => removeFromCart(product._id)}
                    className={`mt-2 rounded text-sm font-semibold text-[#B3261E] underline underline-offset-4 ${ring}`}
                  >
                    Remove
                  </button>
                </div>

                <p className="shrink-0 text-lg font-bold">
                  ₹{Number(product.price).toLocaleString("en-IN")}
                </p>
              </div>
            ))}
          </div>

          {/* SUMMARY */}

          <aside className="rounded-[2rem] bg-[#DCEBE2] p-7 lg:sticky lg:top-28">
            <h2 className={`${display} text-2xl font-bold`}>Order Summary</h2>

            <dl className="mt-6 space-y-3 text-[#4F6667]">
              <div className="flex justify-between">
                <dt>Items</dt>
                <dd className="font-semibold text-[#0E2A2B]">{cart.length}</dd>
              </div>

              <div className="flex justify-between">
                <dt>Delivery</dt>
                <dd className="font-semibold text-[#0E2A2B]">Free</dd>
              </div>
            </dl>

            <div className="my-6 h-px bg-[#0E2A2B]/15" />

            <div className="flex items-end justify-between">
              <span className="font-semibold">Total</span>

              <span className={`${display} text-4xl font-extrabold`}>
                ₹{total.toLocaleString("en-IN")}
              </span>
            </div>

            <Link
              to="/checkout"
              className={`mt-7 block rounded-2xl bg-[#0E2A2B] px-6 py-4 text-center font-semibold text-white transition-colors hover:bg-[#1F4A4C] ${ring}`}
            >
              Proceed to Checkout
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default Cart;