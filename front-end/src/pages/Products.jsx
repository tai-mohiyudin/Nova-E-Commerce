import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getCategories, getProducts } from "../../api";

const body = { fontFamily: "'Figtree', sans-serif" };
const display = "font-['Bricolage_Grotesque',sans-serif] tracking-tight";
const ring =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2A2B]";
  const productBg = "#DCEBE2";

const sorts = [
  { value: "", label: "Default" },
  { value: "Low", label: "Price: Low to High" },
  { value: "High", label: "Price: High to Low" },
  { value: "Name", label: "Name: A-Z" },
];

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams] = useSearchParams();

  // -----------------------------
  // LOAD PRODUCTS
  // -----------------------------
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);

        const response = await getProducts();

        console.log("Products API:", response);

        if (response.status) {
          setProducts(response.data || []);
        } else {
          setError("Products load nahi ho rahe");
        }
      } catch (error) {
        console.log("Products Error:", error);
        setError("Server se products nahi aa rahe");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  // -----------------------------
  // LOAD CATEGORIES
  // -----------------------------
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const response = await getCategories();

        console.log("Categories API:", response);

        if (response.status) {
          setCategories(response.data || []);
        }
      } catch (error) {
        console.log("Category Error:", error);
      }
    };

    loadCategories();
  }, []);

  // -----------------------------
  // CATEGORY FROM URL
  // -----------------------------
  useEffect(() => {
    const categoryFromURL = searchParams.get("category");

    if (categoryFromURL) {
      setSelectedCategory(categoryFromURL);
    }
  }, [searchParams]);

  // -----------------------------
  // ADD TO CART
  // -----------------------------
  const addToCart = (product) => {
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

  // -----------------------------
  // FILTER PRODUCTS
  // -----------------------------
  let filteredProducts = products.filter((product) => {
    const searchMatch = product.name
      ?.toLowerCase()
      .includes(search.toLowerCase());

    let categoryMatch = true;

    if (selectedCategory) {
      // URL se category ID aa rahi hai
      categoryMatch =
        product.categoryID === selectedCategory ||
        product.categoryID?._id === selectedCategory;
    }

    return searchMatch && categoryMatch;
  });

  // -----------------------------
  // SORT PRODUCTS
  // -----------------------------
  if (sortOrder === "Low") {
    filteredProducts.sort((a, b) => Number(a.price) - Number(b.price));
  }

  if (sortOrder === "High") {
    filteredProducts.sort((a, b) => Number(b.price) - Number(a.price));
  }

  if (sortOrder === "Name") {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  }

  // -----------------------------
  // LOADING
  // -----------------------------
  if (loading) {
    return (
      <main className="min-h-screen bg-[#EEF4F0]" style={body}>
        <div className="flex min-h-[70vh] items-center justify-center">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#D3E2DA] border-t-[#0E2A2B]"></div>

            <p className="mt-4 text-[#4F6667]">Loading products...</p>
          </div>
        </div>
      </main>
    );
  }

  // -----------------------------
  // ERROR
  // -----------------------------
  if (error) {
    return (
      <main
        className="flex min-h-screen items-center justify-center bg-[#EEF4F0] px-6"
        style={body}
      >
        <div className="rounded-3xl bg-white p-10 text-center">
          <h1 className={`${display} text-3xl font-bold text-[#B3261E]`}>
            {error}
          </h1>

          <p className="mt-3 text-[#4F6667]">Backend server check karo.</p>
        </div>
      </main>
    );
  }

  const chip = (active) =>
    `rounded-2xl px-4 py-2.5 text-left text-sm font-medium transition-colors ${ring} ${
      active
        ? "bg-[#0E2A2B] text-white"
        : "bg-[#EEF4F0] text-[#0E2A2B] hover:bg-[#DCEBE2]"
    }`;

  return (
    <main className="min-h-screen bg-[#EEF4F0] text-[#0E2A2B]" style={body}>
      <section className="mx-auto max-w-6xl px-3 pb-20 pt-10 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className={`${display} text-5xl font-extrabold sm:text-6xl`}>
              Products
            </h1>
            <p className="mt-3 max-w-md text-[#4F6667]">
              Premium technology, smart devices and accessories designed for
              modern life.
            </p>
          </div>

          <p className="rounded-2xl bg-white px-5 py-3 text-sm text-[#4F6667]">
            Showing{" "}
            <span className="font-bold text-[#0E2A2B]">
              {filteredProducts.length}
            </span>{" "}
            products
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[17rem_1fr]">
          {/* FILTERS */}

          <aside className="h-fit space-y-6 rounded-3xl bg-white p-5 lg:sticky lg:top-28">
            <input
              type="text"
              aria-label="Search products"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-2xl border border-[#D3E2DA] bg-[#EEF4F0] px-4 py-3 text-sm outline-none placeholder:text-[#5F7778] focus:border-[#0E2A2B]"
            />

            <div>
              <h2 className={`${display} mb-3 font-bold`}>Category</h2>

              <div className="flex flex-wrap gap-2 lg:flex-col">
                <button
                  type="button"
                  aria-pressed={selectedCategory === ""}
                  onClick={() => setSelectedCategory("")}
                  className={chip(selectedCategory === "")}
                >
                  All Categories
                </button>

                {categories.map((category) => (
                  <button
                    key={category._id}
                    type="button"
                    aria-pressed={selectedCategory === category._id}
                    onClick={() => setSelectedCategory(category._id)}
                    className={chip(selectedCategory === category._id)}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className={`${display} mb-3 font-bold`}>Sort by</h2>

              <div className="flex flex-wrap gap-2 lg:flex-col">
                {sorts.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    aria-pressed={sortOrder === s.value}
                    onClick={() => setSortOrder(s.value)}
                    className={chip(sortOrder === s.value)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* PRODUCTS */}

          <div>
            {filteredProducts.length === 0 ? (
              <div className="flex min-h-[360px] items-center justify-center rounded-3xl bg-white px-6">
                <div className="text-center">
                  <h2 className={`${display} text-3xl font-bold`}>
                    No products found
                  </h2>

                  <p className="mt-2 text-[#4F6667]">
                    Try another search or category.
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 xl:grid-cols-3">
                {filteredProducts.map((product, i) => (
                  <article key={product._id}>
                    <div
  className="relative aspect-square overflow-hidden rounded-3xl"
  style={{ backgroundColor: productBg }}
>
                      <Link
                        to={`/products/${product._id}`}
                        aria-label={product.name}
                        className="group block h-full"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-contain p-5 mix-blend-multiply transition duration-500 group-hover:scale-105"
                          onError={(e) => {
                            e.currentTarget.src =
                              "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=800";
                          }}
                        />
                      </Link>

                      <button
                        type="button"
                        aria-label={`Add ${product.name} to cart`}
                        onClick={() => addToCart(product)}
                        className={`absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0E2A2B] text-2xl leading-none text-white transition-colors hover:bg-[#1F4A4C] ${ring}`}
                      >
                        +
                      </button>
                    </div>

                    <div className="mt-4 flex items-start justify-between gap-3">
                      <Link
                        to={`/products/${product._id}`}
                        className="min-w-0"
                      >
                        <h2
                          className={`${display} line-clamp-1 text-lg font-semibold`}
                        >
                          {product.name}
                        </h2>
                        <p className="mt-0.5 line-clamp-2 text-sm leading-5 text-[#4F6667]">
                          {product.description}
                        </p>
                      </Link>

                      <p className="shrink-0 rounded-xl bg-white px-3 py-1 text-sm font-bold">
                        ₹{Number(product.price).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Products;