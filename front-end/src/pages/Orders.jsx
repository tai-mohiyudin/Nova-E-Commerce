
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const body = { fontFamily: "'Figtree', sans-serif" };
const display = "font-['Bricolage_Grotesque',sans-serif] tracking-tight";
const ring =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2A2B]";

const BASE_URL = "https://nova-e-commerce-91we.onrender.com/api/v1";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login", { state: { from: "/orders" } });
        return;
      }

      try {
        const response = await fetch(`${BASE_URL}/Orders`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (response.status === 401) {
          localStorage.removeItem("token");
          navigate("/login", { state: { from: "/orders" } });
          return;
        }

        if (!response.ok) {
          throw new Error(data.message || "Failed to load orders");
        }

        setOrders(data.orders || []);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [navigate]);

  return (
    <main className="min-h-screen bg-[#EEF4F0] text-[#0E2A2B]" style={body}>
      <section className="mx-auto max-w-4xl px-3 pb-20 pt-10 sm:px-6">
        <h1 className={`${display} text-5xl font-extrabold sm:text-6xl`}>
          My orders
        </h1>

        {loading ? (
          <div className="mt-10 rounded-[2.5rem] bg-white px-6 py-20 text-center">
            Loading your orders...
          </div>
        ) : error ? (
          <div className="mt-10 rounded-[2.5rem] bg-white px-6 py-12 text-center">
            <h2 className={`${display} text-2xl font-bold`}>
              Unable to load orders
            </h2>
            <p className="mt-3 text-[#4F6667]">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className={`mt-6 rounded-2xl bg-[#0E2A2B] px-6 py-3 font-semibold text-white ${ring}`}
            >
              Try Again
            </button>
          </div>
        ) : orders.length === 0 ? (
          <div className="mt-10 rounded-[2.5rem] bg-white px-6 py-20 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#DCEAF7]">
              <svg
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 8 12 3 3 8v8l9 5 9-5V8z" />
                <path d="M3 8l9 5 9-5M12 13v8" />
              </svg>
            </div>

            <h2 className={`${display} mt-6 text-3xl font-bold`}>
              No orders yet
            </h2>
            <p className="mt-2 text-[#4F6667]">
              Your orders will appear here.
            </p>

            <Link
              to="/products"
              className={`mt-8 inline-block rounded-2xl bg-[#0E2A2B] px-8 py-4 font-semibold text-white transition-colors hover:bg-[#1F4A4C] ${ring}`}
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="mt-10 space-y-3">
            {orders.map((order) => {
              const orderId = order._id;
              const orderDate = order.createdAt
                ? new Date(order.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })
                : "Date unavailable";

              return (
                <Link
                  key={orderId}
                  to={`/orders/${orderId}`}
                  className={`group flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-white p-5 transition-transform hover:-translate-y-0.5 ${ring}`}
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#DCEBE2]">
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
                        <path d="M21 8 12 3 3 8v8l9 5 9-5V8z" />
                        <path d="M3 8l9 5 9-5M12 13v8" />
                      </svg>
                    </span>

                    <div>
                      <p className={`${display} text-lg font-bold`}>
                        Order #{orderId}
                      </p>
                      <p className="text-sm text-[#4F6667]">{orderDate}</p>
                      <p className="mt-1 text-sm font-medium">
                        {order.productName}
                      </p>
                      <span className="mt-2 inline-block rounded-lg bg-[#FBEFC8] px-2 py-1 text-xs font-bold">
                        {order.status || "Pending"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="rounded-xl bg-[#FBEFC8] px-3 py-2 font-bold">
                      ₹{Number(order.price).toLocaleString("en-IN")}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF4F0] transition-colors group-hover:bg-[#0E2A2B] group-hover:text-white">
                      →
                    </span>
                  </div>
                </Link>

              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

export default Orders;
