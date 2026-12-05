
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const API = "https://nova-e-commerce-91we.onrender.com/api/v1";

export default function AdminOrderDetails() {
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(`${API}/Admin/Orders/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load order details");
        }

        setOrder(data.order);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#EEF4F0] p-10 text-center text-[#0E2A2B]">
        Loading order details...
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-[#EEF4F0] p-8">
        <p className="mb-4 text-red-600">{error || "Order not found"}</p>
        <Link
          to="/admin/orders"
          className="font-semibold text-[#0E2A2B] underline"
        >
          Back to Admin Orders
        </Link>
      </div>
    );
  }

  const customer = order.customer || {};

  return (
    <div className="min-h-screen bg-[#EEF4F0] px-4 py-8 md:px-10">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/admin/orders"
          className="mb-6 inline-flex items-center gap-2 font-semibold text-[#4F6667] hover:text-[#0E2A2B]"
        >
          ← Back to Orders
        </Link>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#4F6667]">
              Admin Panel
            </p>
            <h1 className="text-3xl font-bold text-[#0E2A2B] md:text-4xl">
              Order Details
            </h1>
            <p className="mt-2 break-all text-sm text-[#4F6667]">
              Order ID: {order._id}
            </p>
          </div>

          <span className="rounded-full bg-white px-5 py-2 text-sm font-bold text-[#0E2A2B] shadow-sm">
            {order.status || "Pending"}
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-[#D3E2DA] bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-xl font-bold text-[#0E2A2B]">
              Customer Information
            </h2>

            <div className="space-y-4">
              <Info label="Full Name" value={customer.name} />
              <Info label="Phone Number" value={customer.phone} />
              <Info label="Address" value={customer.address} />
              <Info label="City" value={customer.city} />
              <Info label="Pincode" value={customer.pincode} />
            </div>
          </section>

          <section className="rounded-2xl border border-[#D3E2DA] bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-xl font-bold text-[#0E2A2B]">
              Product Information
            </h2>

            <div className="space-y-4">
              <Info label="Product Name" value={order.productName} />
              <Info
                label="Product ID"
                value={order.productId}
              />
              <Info
                label="Price"
                value={
                  order.price != null
                    ? `₹${Number(order.price).toLocaleString("en-IN")}`
                    : "—"
                }
              />
              <Info
                label="Order Date"
                value={
                  order.createdAt
                    ? new Date(order.createdAt).toLocaleString("en-IN")
                    : "—"
                }
              />
              <Info label="Order Status" value={order.status || "Pending"} />
            </div>
          </section>
        </div>

        <div className="mt-6 rounded-2xl border border-[#D3E2DA] bg-white p-6 shadow-sm">
          <h2 className="mb-2 text-xl font-bold text-[#0E2A2B]">
            Order Summary
          </h2>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[#4F6667]">{order.productName}</p>
            <p className="text-2xl font-bold text-[#0E2A2B]">
              ₹{Number(order.price || 0).toLocaleString("en-IN")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="border-b border-[#EEF4F0] pb-3 last:border-0">
      <p className="mb-1 text-sm text-[#4F6667]">{label}</p>
      <p className="break-words font-semibold text-[#0E2A2B]">
        {value || "—"}
      </p>
    </div>
  );
}
