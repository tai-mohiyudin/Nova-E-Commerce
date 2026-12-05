import { Link } from "react-router-dom";

const ring =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2A2B]";

function ProductCard({ product }) {
  const addToCart = () => {
    const oldCart = JSON.parse(localStorage.getItem("cart") || "[]");

    const alreadyExist = oldCart.find((item) => item._id === product._id);

    if (alreadyExist) {
      alert("Product already added to cart");
      return;
    }

    const newCart = [...oldCart, product];

    localStorage.setItem("cart", JSON.stringify(newCart));

    window.dispatchEvent(new Event("cartUpdated"));

    alert("Product added to cart");
  };

  const addToWishlist = () => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");

    if (wishlist.some((item) => item._id === product._id)) {
      alert("Product already in wishlist");
      return;
    }

    wishlist.push(product);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    window.dispatchEvent(new Event("wishlistUpdated"));

    alert("Added to wishlist");
  };

  return (
    <article
      className="group text-[#0E2A2B]"
      style={{ fontFamily: "'Figtree', sans-serif" }}
    >
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-[#DCEBE2]">
        <Link
          to={`/products/${product._id}`}
          aria-label={product.name}
          className="block h-full"
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain p-6 mix-blend-multiply transition duration-500 group-hover:scale-105"
          />
        </Link>

        <button
          type="button"
          aria-label="Add to wishlist"
          onClick={addToWishlist}
          className={`absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/90 text-xl transition-colors hover:bg-[#FF7A59] ${ring}`}
        >
          ♡
        </button>

        <button
          type="button"
          aria-label={`Add ${product.name} to cart`}
          onClick={addToCart}
          className={`absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0E2A2B] text-2xl leading-none text-white transition-colors hover:bg-[#1F4A4C] ${ring}`}
        >
          +
        </button>
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <Link to={`/products/${product._id}`} className="min-w-0">
          <h3 className="line-clamp-1 font-['Bricolage_Grotesque',sans-serif] text-lg font-semibold">
            {product.name}
          </h3>
          <p className="mt-0.5 line-clamp-1 text-sm text-[#4F6667]">
            {product.description}
          </p>
        </Link>

        <p className="shrink-0 rounded-xl bg-[#FBEFC8] px-3 py-1 text-sm font-bold">
          ₹{Number(product.price).toLocaleString("en-IN")}
        </p>
      </div>
    </article>
  );
}

export default ProductCard;