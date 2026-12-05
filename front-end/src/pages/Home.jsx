import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../../api";

const body = { fontFamily: "'Figtree', sans-serif" };
const display = "font-['Bricolage_Grotesque',sans-serif] tracking-tight";
const ring =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2A2B]";
const tints = ["#DCEBE2", "#FBEFC8", "#DCEAF7", "#FADFD8"];

const money = (v) => `₹${Number(v).toLocaleString("en-IN")}`;

const Icon = ({ size = 26, children }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const slides = [
  {
    title: "Technology for your lifestyle.",
    text: "Premium smartphones, laptops, headphones, cameras and smart devices designed for modern living.",
    cta: "Shop Products",
    to: "/products",
    bg: "#DCEBE2",
  },
  {
    title: "Sound that surrounds you.",
    text: "Discover headphones and audio built for immersive everyday listening.",
    cta: "Explore Categories",
    to: "/categories",
    bg: "#FBEFC8",
  },
  {
    title: "Smart devices, made simple.",
    text: "Watches, gadgets and accessories that fit naturally into modern life.",
    cta: "Shop Now",
    to: "/products",
    bg: "#DCEAF7",
  },
];

const categories = [
  {
    title: "Smartphones",
    text: "Latest mobile technology",
    bg: "#DCEBE2",
    span: "md:col-span-2 md:row-span-2",
    icon: (
      <>
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M12 18h.01" />
      </>
    ),
  },
  {
    title: "Laptops",
    text: "Power for work & play",
    bg: "#FBEFC8",
    span: "",
    icon: (
      <>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </>
    ),
  },
  {
    title: "Headphones",
    text: "Immersive sound",
    bg: "#DCEAF7",
    span: "",
    icon: (
      <>
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </>
    ),
  },
  {
    title: "Smart Watches",
    text: "Smart everyday living",
    bg: "#FADFD8",
    span: "md:col-span-2",
    icon: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 9v3l1.5 1.5" />
        <path d="m16.5 17.4-.4 3.8a2 2 0 0 1-2 1.8H9.8a2 2 0 0 1-2-1.8l-.3-3.8m0-10.8.3-3.8A2 2 0 0 1 9.8 1h4.4a2 2 0 0 1 2 1.8l.3 3.8" />
      </>
    ),
  },
];

const promises = [
  {
    title: "Fast Delivery",
    text: "Quick & secure delivery",
    bg: "#DCEBE2",
    icon: (
      <>
        <rect x="1" y="3" width="15" height="13" />
        <path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </>
    ),
  },
  {
    title: "Premium Products",
    text: "Quality technology",
    bg: "#FBEFC8",
    icon: <path d="M5 13l4 4L19 7" />,
  },
  {
    title: "Easy Returns",
    text: "Simple return process",
    bg: "#DCEAF7",
    icon: (
      <>
        <path d="M1 4v6h6" />
        <path d="M3.5 15a9 9 0 1 0 2.1-9.4L1 10" />
      </>
    ),
  },
];

// Hero slider: autoplay, arrows, progress bars. Pauses on hover/focus and for reduced motion.
function HeroSlider({ products }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = slides.length;
  const go = (i) => setIndex((i + total) % total);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (paused || reduce) return undefined;

    const timer = setInterval(() => setIndex((i) => (i + 1) % total), 5500);

    return () => clearInterval(timer);
  }, [paused, total]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured"
      className="mx-auto max-w-6xl px-3 pt-6 sm:px-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <h1 className="sr-only">NOVA premium electronics</h1>

      <div
        className="relative overflow-hidden rounded-[2.5rem] transition-colors duration-700"
        style={{ backgroundColor: slides[index].bg }}
      >
        <div
          className="flex transition-transform duration-700 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide, i) => {
            const product = products[i];
            const tab = i === index ? 0 : -1;

            return (
              <div
                key={slide.title}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${total}`}
                aria-hidden={i !== index}
                className="grid min-w-full items-center gap-6 px-6 pb-28 pt-12 md:grid-cols-[1.1fr_1fr] md:px-14 md:pt-16"
              >
                <div>
                  <h2
                    className={`${display} text-5xl font-extrabold leading-[1] sm:text-7xl`}
                  >
                    {slide.title}
                  </h2>

                  <p className="mt-6 max-w-md text-lg leading-8 text-[#4F6667]">
                    {slide.text}
                  </p>

                  <Link
                    to={slide.to}
                    tabIndex={tab}
                    className={`mt-8 inline-block rounded-2xl bg-[#0E2A2B] px-8 py-4 font-semibold text-white transition-colors hover:bg-[#1F4A4C] ${ring}`}
                  >
                    {slide.cta}
                  </Link>
                </div>

                <div className="relative mx-auto aspect-square w-full max-w-sm md:max-w-md">
                  <div className="absolute inset-0 rounded-full bg-white/60" />

                  {product && (
                    <Link
                      to={`/products/${product._id}`}
                      tabIndex={tab}
                      aria-label={product.name}
                      className={`group absolute inset-0 rounded-full ${ring}`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full rounded-full object-contain p-10 mix-blend-multiply transition duration-700 group-hover:scale-105"
                      />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls */}

        <div className="absolute inset-x-6 bottom-5 flex items-center justify-between md:inset-x-14">
          <div className="flex items-center gap-3">
            <p className={`${display} text-lg font-bold`} aria-hidden="true">
              0{index + 1}
              <span className="text-[#4F6667]"> / 0{total}</span>
            </p>

            <div className="flex">
              {slides.map((slide, i) => (
                <button
                  key={slide.title}
                  type="button"
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === index}
                  onClick={() => go(i)}
                  className={`flex h-11 w-10 items-center justify-center ${ring}`}
                >
                  <span
                    className={`h-1 w-8 rounded-full transition-colors ${
                      i === index ? "bg-[#0E2A2B]" : "bg-[#0E2A2B]/25"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => go(index - 1)}
              className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-lg transition-colors hover:bg-[#0E2A2B] hover:text-white ${ring}`}
            >
              ←
            </button>

            <button
              type="button"
              aria-label="Next slide"
              onClick={() => go(index + 1)}
              className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-lg transition-colors hover:bg-[#0E2A2B] hover:text-white ${ring}`}
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Tile({ product, tint, onAdd, onWish, big, className = "" }) {
  const details = `/products/${product._id}`;

  return (
    <article className={`flex flex-col ${className}`}>
      <div
        className={`relative overflow-hidden rounded-3xl ${
          big ? "min-h-[18rem] flex-1" : "aspect-square"
        }`}
        style={{ backgroundColor: tint }}
      >
        <Link to={details} aria-label={product.name} className="group block h-full">
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 h-full w-full object-contain p-6 mix-blend-multiply transition duration-500 group-hover:scale-105"
          />
        </Link>

        {onWish && (
          <button
            type="button"
            aria-label="Add to wishlist"
            onClick={() => onWish(product)}
            className={`absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/90 text-xl transition-colors hover:bg-[#FF7A59] ${ring}`}
          >
            ♡
          </button>
        )}

        <button
          type="button"
          aria-label={`Add ${product.name} to cart`}
          onClick={() => onAdd(product)}
          className={`absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0E2A2B] text-2xl leading-none text-white transition-colors hover:bg-[#1F4A4C] ${ring}`}
        >
          +
        </button>
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <Link to={details} className="min-w-0">
          <h3
            className={`${display} line-clamp-1 font-semibold ${
              big ? "text-2xl" : "text-lg"
            }`}
          >
            {product.name}
          </h3>
          <p className="mt-0.5 line-clamp-1 text-sm text-[#4F6667]">
            {product.description}
          </p>
        </Link>

        <p className="shrink-0 rounded-xl bg-white px-3 py-1 text-sm font-bold">
          {money(product.price)}
        </p>
      </div>
    </article>
  );
}

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await getProducts();

        console.log("Home Products:", response);

        if (response.status) {
          setProducts(response.data || []);
        }
      } catch (error) {
        console.log("Home Products Error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  // =================================
  // ADD TO CART
  // =================================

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

  // =================================
  // WISHLIST
  // =================================

  const addToWishlist = (product) => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");

    const alreadyExist = wishlist.some((item) => item._id === product._id);

    if (alreadyExist) {
      alert("Product already in wishlist");
      return;
    }

    wishlist.push(product);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    window.dispatchEvent(new Event("wishlistUpdated"));

    alert("Added to wishlist");
  };

  const featuredProducts = products.slice(0, 5);
  const newProducts = products.slice(5, 9);

  return (
    <main className="min-h-screen bg-[#EEF4F0] pb-6 text-[#0E2A2B]" style={body}>
      <HeroSlider products={products} />

      {/* CATEGORIES (bento) */}

      <section className="mx-auto max-w-6xl px-3 py-16 sm:px-6">
        <h2 className={`${display} text-4xl font-bold sm:text-5xl`}>
          Shop by category
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-2">
          {categories.map((c) => (
            <Link
              key={c.title}
              to="/products"
              style={{ backgroundColor: c.bg }}
              className={`group flex min-h-[10rem] flex-col justify-between rounded-3xl p-6 transition-transform hover:-translate-y-1 ${c.span} ${ring}`}
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/70">
                <Icon>{c.icon}</Icon>
              </span>

              <div className="flex items-end justify-between gap-3">
                <div>
                  <h3 className={`${display} text-xl font-bold md:text-2xl`}>
                    {c.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#4F6667]">{c.text}</p>
                </div>

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white transition-colors group-hover:bg-[#0E2A2B] group-hover:text-white">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}

      <section className="mx-auto max-w-6xl px-3 pb-16 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className={`${display} text-4xl font-bold sm:text-5xl`}>
            Popular products
          </h2>

          <Link
            to="/products"
            className={`rounded-xl bg-white px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-[#0E2A2B] hover:text-white ${ring}`}
          >
            View all
          </Link>
        </div>

        {loading ? (
          <p className="mt-12 text-center text-[#4F6667]">Loading products...</p>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
            {featuredProducts.map((product, i) => (
              <Tile
                key={product._id}
                product={product}
                tint={tints[i % tints.length]}
                onAdd={addToCart}
                onWish={addToWishlist}
                big={i === 0}
                className={i === 0 ? "sm:col-span-2 lg:row-span-2" : ""}
              />
            ))}
          </div>
        )}
      </section>

      {/* PROMISES */}

      <section className="mx-auto max-w-6xl px-3 pb-16 sm:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          {promises.map((p) => (
            <div
              key={p.title}
              className="flex items-center gap-4 rounded-3xl bg-white p-6"
            >
              <span
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
                style={{ backgroundColor: p.bg }}
              >
                <Icon>{p.icon}</Icon>
              </span>

              <div>
                <h3 className={`${display} text-lg font-bold`}>{p.title}</h3>
                <p className="text-sm text-[#4F6667]">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BANNER */}

      <section className="mx-auto max-w-6xl px-3 pb-16 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 rounded-[2.5rem] bg-[#FF7A59] p-8 md:flex-row md:items-center md:p-14">
          <h2
            className={`${display} max-w-xl text-4xl font-extrabold leading-[1.05] sm:text-6xl`}
          >
            Upgrade your setup.
          </h2>

          <Link
            to="/products"
            className={`rounded-2xl bg-[#0E2A2B] px-9 py-4 font-semibold text-white transition-colors hover:bg-[#1F4A4C] ${ring}`}
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* NEW ARRIVALS */}

      <section className="mx-auto max-w-6xl px-3 pb-10 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className={`${display} text-4xl font-bold sm:text-5xl`}>Just in</h2>

          <Link
            to="/products"
            className={`rounded-xl bg-white px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-[#0E2A2B] hover:text-white ${ring}`}
          >
            Shop all
          </Link>
        </div>

        <div className="-mx-3 mt-8 flex snap-x gap-5 overflow-x-auto px-3 pb-4 sm:mx-0 sm:px-0">
          {newProducts.map((product, i) => (
            <Tile
              key={product._id}
              product={product}
              tint={tints[(i + 2) % tints.length]}
              onAdd={addToCart}
              className="w-64 shrink-0 snap-start sm:w-72"
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;