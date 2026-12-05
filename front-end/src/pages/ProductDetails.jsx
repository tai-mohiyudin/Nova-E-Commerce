
import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { getProducts } from "../../api";

const body = {
  fontFamily: "'Figtree', sans-serif",
};

const display =
  "font-['Bricolage_Grotesque',sans-serif] tracking-tight";

const ring =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2A2B]";

const perks = [
  {
    title: "Fast delivery",
    text: "Quick & secure delivery",
    bg: "#DCEBE2",
  },
  {
    title: "Premium product",
    text: "Quality technology",
    bg: "#FBEFC8",
  },
  {
    title: "Easy returns",
    text: "Simple return process",
    bg: "#DCEAF7",
  },
];

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [inWishlist, setInWishlist] = useState(false);

  // Load product details
  useEffect(() => {
    const loadProduct = async () => {
      try {
        const response = await getProducts();

        // Supports APIs returning either an array or { data: [...] }
        const products = Array.isArray(response.data)
          ? response.data
          : Array.isArray(response.data?.data)
            ? response.data.data
            : [];

        const found = products.find(
          (item) => String(item._id) === String(id)
        );

        setProduct(found || null);

        if (found) {
          const wishlist = JSON.parse(
            localStorage.getItem("wishlist") || "[]"
          );

          setInWishlist(
            wishlist.some(
              (item) => String(item._id) === String(found._id)
            )
          );
        }
      } catch (error) {
        console.error("Error loading product:", error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  // ADD TO CART
  const addToCart = () => {
    if (!product) return;

    try {
      const cart = JSON.parse(
        localStorage.getItem("cart") || "[]"
      );

      const alreadyExist = cart.some(
        (item) => String(item._id) === String(product._id)
      );

      if (alreadyExist) {
        alert("Product already in cart!");
        return;
      }

      cart.push(product);

      localStorage.setItem("cart", JSON.stringify(cart));

      window.dispatchEvent(new Event("cartUpdated"));

      alert("Product added to cart!");
    } catch (error) {
      console.error("Error adding product to cart:", error);
      alert("Unable to add product to cart.");
    }
  };

 // BUY NOW
const buyNow = () => {
  if (!product) return;

  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/login", {
      state: {
        from: `/checkout/${product._id}`,
      },
    });
    return;
  }

  navigate(`/checkout/${product._id}`);
};

  // ADD / REMOVE WISHLIST
  const toggleWishlist = () => {
    if (!product) return;

    try {
      const wishlist = JSON.parse(
        localStorage.getItem("wishlist") || "[]"
      );

      const alreadyExist = wishlist.some(
        (item) => String(item._id) === String(product._id)
      );

      if (alreadyExist) {
        const updatedWishlist = wishlist.filter(
          (item) => String(item._id) !== String(product._id)
        );

        localStorage.setItem(
          "wishlist",
          JSON.stringify(updatedWishlist)
        );

        setInWishlist(false);

        window.dispatchEvent(new Event("wishlistUpdated"));

        alert("Removed from wishlist!");
      } else {
        wishlist.push(product);

        localStorage.setItem(
          "wishlist",
          JSON.stringify(wishlist)
        );

        setInWishlist(true);

        window.dispatchEvent(new Event("wishlistUpdated"));

        alert("Added to wishlist!");
      }
    } catch (error) {
      console.error("Error updating wishlist:", error);
      alert("Unable to update wishlist.");
    }
  };

  // LOADING
  if (loading) {
    return (
      <div
        className="flex min-h-screen items-center justify-center bg-[#EEF4F0] text-[#4F6667]"
        style={body}
      >
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#D3E2DA] border-t-[#0E2A2B]" />
          <p className="text-lg font-medium">Loading product...</p>
        </div>
      </div>
    );
  }

  // PRODUCT NOT FOUND
  if (!product) {
    return (
      <div
        className="flex min-h-screen flex-col items-center justify-center bg-[#EEF4F0] px-6 text-center text-[#0E2A2B]"
        style={body}
      >
        <h1 className={`${display} text-4xl font-bold`}>
          Product not found
        </h1>

        <p className="mt-4 text-[#4F6667]">
          Sorry, we could not find this product.
        </p>

        <Link
          to="/products"
          className={`mt-8 rounded-2xl bg-[#0E2A2B] px-8 py-4 font-semibold text-white transition-colors hover:bg-[#1F4A4C] ${ring}`}
        >
          Back to Products
        </Link>
      </div>
    );
  }

  // PRODUCT DETAILS PAGE
  return (
    <main
      className="min-h-screen bg-[#EEF4F0] text-[#0E2A2B]"
      style={body}
    >
      <section className="mx-auto max-w-6xl px-3 pb-20 pt-10 sm:px-6">

        {/* BREADCRUMB */}
        <nav
          aria-label="Breadcrumb"
          className="text-sm text-[#4F6667]"
        >
          <Link
            to="/"
            className={`rounded hover:text-[#0E2A2B] ${ring}`}
          >
            Home
          </Link>

          <span className="mx-2">/</span>

          <Link
            to="/products"
            className={`rounded hover:text-[#0E2A2B] ${ring}`}
          >
            Products
          </Link>

          <span className="mx-2">/</span>

          <span className="font-medium text-[#0E2A2B]">
            {product.name}
          </span>
        </nav>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.1fr_1fr]">

          {/* PRODUCT IMAGE */}
          <div className="relative overflow-hidden rounded-[2.5rem] bg-[#DCEBE2] lg:sticky lg:top-28">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/50" />

            <img
              src={product.image}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.style.visibility = "hidden";
              }}
              className="relative h-[380px] w-full object-contain p-8 mix-blend-multiply sm:h-[560px] sm:p-14"
            />
          </div>

          {/* PRODUCT INFORMATION */}
          <div className="rounded-[2.5rem] bg-white p-6 shadow-sm sm:p-10">

            <p className="inline-flex rounded-full bg-[#DCEBE2] px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#0E2A2B]">
              NOVA Collection
            </p>

            <h1
              className={`${display} mt-5 text-4xl font-extrabold leading-[1.05] sm:text-5xl`}
            >
              {product.name}
            </h1>

            {/* PRICE */}
            <p className="mt-6 inline-block rounded-2xl bg-[#FBEFC8] px-5 py-3 text-3xl font-bold">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </p>

            {/* DESCRIPTION */}
            <div className="mt-8">
              <h2 className="text-lg font-bold">
                Product Description
              </h2>

              <p className="mt-3 text-base leading-8 text-[#4F6667]">
                {product.description || "No description available for this product."}
              </p>
            </div>

            {/* ACTION BUTTONS */}
            <div className="mt-10 flex flex-col gap-3">

              {/* ADD TO CART + WISHLIST */}
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={addToCart}
                  className={`min-h-14 flex-1 rounded-2xl bg-[#0E2A2B] px-4 font-semibold text-white transition-all hover:bg-[#1F4A4C] active:scale-[0.98] ${ring}`}
                >
                  Add to Cart
                </button>

                <button
                  type="button"
                  onClick={toggleWishlist}
                  aria-pressed={inWishlist}
                  aria-label={
                    inWishlist
                      ? "Remove from wishlist"
                      : "Add to wishlist"
                  }
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl transition-all ${ring} ${
                    inWishlist
                      ? "bg-[#FF7A59] text-[#0E2A2B]"
                      : "bg-[#EEF4F0] text-[#0E2A2B] hover:bg-[#FADFD8]"
                  }`}
                >
                  {inWishlist ? "♥" : "♡"}
                </button>
              </div>

              {/* BUY NOW */}
              <button
                type="button"
                onClick={buyNow}
                className={`flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#FF7A59] px-6 font-bold text-[#0E2A2B] transition-all hover:bg-[#FF9278] active:scale-[0.98] ${ring}`}
              >
                Buy Now
                <span aria-hidden="true">→</span>
              </button>

              <p className="text-center text-xs text-[#4F6667]">
                Secure shopping · Easy returns
              </p>
            </div>

            {/* PRODUCT PERKS */}
            <ul className="mt-10 grid gap-3">
              {perks.map((perk) => (
                <li
                  key={perk.title}
                  className="flex items-center gap-4 rounded-2xl p-4"
                  style={{ backgroundColor: perk.bg }}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/80 font-bold">
                    ✓
                  </span>

                  <div>
                    <p className="font-semibold">{perk.title}</p>
                    <p className="text-sm text-[#4F6667]">
                      {perk.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            {/* BACK TO PRODUCTS */}
            <Link
              to="/products"
              className={`mt-8 inline-flex rounded-lg font-semibold text-[#4F6667] transition-colors hover:text-[#0E2A2B] ${ring}`}
            >
              ← Continue shopping
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ProductDetails;
