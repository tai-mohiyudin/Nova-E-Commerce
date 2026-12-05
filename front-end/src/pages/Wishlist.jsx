import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const body = { fontFamily: "'Figtree', sans-serif" };
const display = "font-['Bricolage_Grotesque',sans-serif] tracking-tight";
const ring =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2A2B]";
const tints = ["#DCEBE2", "#FBEFC8", "#DCEAF7", "#FADFD8"];

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);

  const loadWishlist = () => {
    const data = JSON.parse(localStorage.getItem("wishlist") || "[]");

    setWishlist(data);
  };

  useEffect(() => {
    loadWishlist();

    window.addEventListener("wishlistUpdated", loadWishlist);

    return () => {
      window.removeEventListener("wishlistUpdated", loadWishlist);
    };
  }, []);

  const removeFromWishlist = (id) => {
    const newWishlist = wishlist.filter((item) => item._id !== id);

    localStorage.setItem("wishlist", JSON.stringify(newWishlist));

    setWishlist(newWishlist);

    window.dispatchEvent(new Event("wishlistUpdated"));
  };

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    const alreadyExist = cart.some((item) => item._id === product._id);

    if (alreadyExist) {
      alert("Product already in cart");
      return;
    }

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    window.dispatchEvent(new Event("cartUpdated"));

    alert("Product added to cart");
  };

  if (wishlist.length === 0) {
    return (
      <main
        className="flex min-h-[80vh] items-center justify-center bg-[#EEF4F0] px-6 text-[#0E2A2B]"
        style={body}
      >
        <div className="max-w-md rounded-[2.5rem] bg-white p-12 text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#FADFD8]">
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
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
            </svg>
          </div>

          <h1 className={`${display} mt-6 text-3xl font-bold`}>
            Your wishlist is empty
          </h1>

          <p className="mt-3 text-[#4F6667]">
            Save your favorite products here.
          </p>

          <Link
            to="/products"
            className={`mt-8 inline-block rounded-2xl bg-[#0E2A2B] px-8 py-4 font-semibold text-white transition-colors hover:bg-[#1F4A4C] ${ring}`}
          >
            Explore Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#EEF4F0] text-[#0E2A2B]" style={body}>
      <section className="mx-auto max-w-6xl px-3 pb-20 pt-10 sm:px-6">
        <h1 className={`${display} text-5xl font-extrabold sm:text-6xl`}>
          Wishlist
          <span className="ml-3 align-middle text-2xl font-bold text-[#4F6667]">
            ({wishlist.length})
          </span>
        </h1>

        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {wishlist.map((product, i) => (
            <article key={product._id}>
              <Link
                to={`/products/${product._id}`}
                aria-label={product.name}
                className="group block aspect-square overflow-hidden rounded-3xl"
                style={{ backgroundColor: tints[i % tints.length] }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain p-5 mix-blend-multiply transition duration-500 group-hover:scale-105"
                />
              </Link>

              <div className="mt-4 flex items-start justify-between gap-3">
                <Link
                  to={`/products/${product._id}`}
                  className={`${display} line-clamp-1 min-w-0 text-lg font-semibold`}
                >
                  {product.name}
                </Link>

                <p className="shrink-0 rounded-xl bg-white px-3 py-1 text-sm font-bold">
                  ₹{Number(product.price).toLocaleString("en-IN")}
                </p>
              </div>

              <div className="mt-4 grid gap-2">
                <button
                  onClick={() => addToCart(product)}
                  className={`min-h-11 rounded-2xl bg-[#0E2A2B] text-sm font-semibold text-white transition-colors hover:bg-[#1F4A4C] ${ring}`}
                >
                  Add to Cart
                </button>

                <button
                  onClick={() => removeFromWishlist(product._id)}
                  className={`min-h-11 rounded-2xl bg-white text-sm font-semibold text-[#B3261E] transition-colors hover:bg-[#FADFD8] ${ring}`}
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Wishlist;