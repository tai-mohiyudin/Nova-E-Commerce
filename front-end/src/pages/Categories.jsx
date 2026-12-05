import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCategories } from "../../api";

const tints = ["#DCEBE2", "#FBEFC8", "#DCEAF7", "#FADFD8"];

function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const response = await getCategories();

        if (response.status) {
          setCategories(response.data);
        }
      } catch (error) {
        console.log(error);
      }
    };

    loadCategories();
  }, []);

  return (
    <main
      className="min-h-screen bg-[#EEF4F0] text-[#0E2A2B]"
      style={{ fontFamily: "'Figtree', sans-serif" }}
    >
      <section className="mx-auto max-w-6xl px-3 pb-20 pt-10 sm:px-6">
        <h1 className="font-['Bricolage_Grotesque',sans-serif] text-5xl font-extrabold tracking-tight sm:text-6xl">
          Shop by category
        </h1>

        <p className="mt-4 max-w-md text-[#4F6667]">
          Find the technology and electronics you need.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, i) => (
            <Link
              key={category._id}
              to={`/products?category=${category._id}`}
              style={{ backgroundColor: tints[i % tints.length] }}
              className="group flex min-h-[14rem] flex-col justify-between rounded-[2rem] p-7 transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2A2B]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/70">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </span>

              <div className="flex items-end justify-between gap-3">
                <div>
                  <h2 className="font-['Bricolage_Grotesque',sans-serif] text-2xl font-bold tracking-tight">
                    {category.name}
                  </h2>

                  <p className="mt-1 text-sm text-[#4F6667]">
                    Explore {category.name} products
                  </p>
                </div>

                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white transition-colors group-hover:bg-[#0E2A2B] group-hover:text-white">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Categories;