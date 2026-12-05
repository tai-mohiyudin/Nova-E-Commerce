
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const steps = ["Processing", "Packed", "Shipped", "Delivered"];
const BASE_URL = "https://nova-e-commerce-91we.onrender.com/api/v1";

function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrder = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login", {
          state: { from: `/orders/${id}` },
        });
        return;
      }

      try {
        const response = await fetch(`${BASE_URL}/Orders/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (response.status === 401) {
          localStorage.removeItem("token");
          navigate("/login", {
            state: { from: `/orders/${id}` },
          });
          return;
        }

        if (!response.ok) {
          throw new Error(data.message || "Order not found");
        }

        setOrder(data.order);
      } catch (err) {
        setError(err.message || "Unable to load order");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, navigate]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#EEF4F0] p-10 text-center text-[#0E2A2B]">
        Loading order details...
      </main>
    );
  }

  if (error || !order) {
    return (
      <main className="min-h-screen bg-[#EEF4F0] px-4 py-16 text-center text-[#0E2A2B]">
        <h1 className="text-3xl font-bold">Order not found</h1>
        <p className="mt-3 text-[#4F6667]">
          {error || "This order does not exist."}
        </p>
        <Link
          to="/orders"
          className="mt-6 inline-block rounded-2xl bg-[#0E2A2B] px-6 py-3 font-semibold text-white"
        >
          Back to Orders
        </Link>
      </main>
    );
  }

  const status = order.status || "Pending";
  const currentStep = steps.indexOf(status);

  const date = order.createdAt
    ? new Date(order.createdAt).toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "Date unavailable";

  return (
    <main
      className="min-h-screen bg-[#EEF4F0] text-[#0E2A2B]"
      style={{ fontFamily: "'Figtree', sans-serif" }}
    >
      <section className="mx-auto max-w-4xl px-3 pb-20 pt-10 sm:px-6">
        <Link
          to="/orders"
          className="rounded text-sm font-semibold text-[#4F6667] hover:text-[#0E2A2B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2A2B]"
        >
          ← Back to Orders
        </Link>

        <h1 className="mt-5 font-['Bricolage_Grotesque',sans-serif] text-5xl font-extrabold tracking-tight sm:text-6xl">
          Order details
        </h1>

        <div className="mt-10 rounded-[2.5rem] bg-white p-6 sm:p-10">
          <p className="text-sm text-[#4F6667]">Order ID</p>

          <p className="mt-1 break-all font-['Bricolage_Grotesque',sans-serif] text-2xl font-bold tracking-tight sm:text-3xl">
            #{order._id}
          </p>

          <p className="mt-3 text-sm text-[#4F6667]">
            Placed on {date}
          </p>

          <div className="my-8 h-px bg-[#D3E2DA]" />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-semibold">Status</span>

            <span
              className={`rounded-xl px-4 py-1.5 text-sm font-bold ${
                status === "Delivered"
                  ? "bg-green-100 text-green-700"
                  : status === "Cancelled"
                  ? "bg-red-100 text-red-700"
                  : "bg-[#FBEFC8]"
              }`}
            >
              {status}
            </span>
          </div>

          {status === "Cancelled" ? (
            <p className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">
              This order has been cancelled.
            </p>
          ) : (
            <ol
              className="mt-8 grid grid-cols-4 gap-2"
              aria-label="Order progress"
            >
              {steps.map((step, i) => {
                const activeIndex =
                  currentStep === -1 ? 0 : currentStep;

                const active = i <= activeIndex;

                return (
                  <li
                    key={step}
                    aria-current={i === activeIndex ? "step" : undefined}
                  >
                    <div
                      className={`h-2 rounded-full ${
                        active ? "bg-[#FF7A59]" : "bg-[#D3E2DA]"
                      }`}
                    />
                    <p
                      className={`mt-2 text-xs sm:text-sm ${
                        active ? "font-bold" : "text-[#4F6667]"
                      }`}
                    >
                      {step}
                    </p>
                  </li>
                );
              })}
            </ol>
          )}

          <div className="my-8 h-px bg-[#D3E2DA]" />

          <h2 className="text-xl font-bold">Product</h2>
          <p className="mt-3 text-[#4F6667]">{order.productName}</p>
          <p className="mt-2 text-2xl font-bold">
            ₹{Number(order.price).toLocaleString("en-IN")}
          </p>

          <div className="my-8 h-px bg-[#D3E2DA]" />

          <h2 className="text-xl font-bold">Delivery address</h2>
          <div className="mt-3 space-y-1 text-[#4F6667]">
            <p className="font-semibold text-[#0E2A2B]">
              {order.customer?.name}
            </p>
            <p>{order.customer?.phone}</p>
            <p>{order.customer?.address}</p>
            <p>
              {order.customer?.city} - {order.customer?.pincode}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default OrderDetails;
