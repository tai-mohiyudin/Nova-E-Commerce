
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const BASE_URL = "https://nova-e-commerce-91we.onrender.com/api/v1";

const STATUSES = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

function formatDate(date) {
  if (!date) return "N/A";

  const parsed = new Date(date);

  return Number.isNaN(parsed.getTime())
    ? "N/A"
    : parsed.toLocaleDateString("en-IN");
}

function getStatusStyle(status) {
  switch (status) {
    case "Delivered":
      return "bg-green-100 text-green-700";
    case "Cancelled":
      return "bg-red-100 text-red-700";
    case "Shipped":
      return "bg-blue-100 text-blue-700";
    case "Processing":
      return "bg-purple-100 text-purple-700";
    default:
      return "bg-amber-100 text-amber-700";
  }
}

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token =
          localStorage.getItem("token") ||
          localStorage.getItem("authToken");

        if (!token) {
          throw new Error("Please login again.");
        }

        const response = await fetch(
          `${BASE_URL}/Admin/Orders`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message || "Failed to load orders"
          );
        }

        const orderData = Array.isArray(result.orders)
          ? result.orders
          : Array.isArray(result.data)
          ? result.data
          : Array.isArray(result)
          ? result
          : [];

        setOrders(orderData);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    if (user.role === "admin") {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);
      setMessage("");
      setError("");

      const token =
        localStorage.getItem("token") ||
        localStorage.getItem("authToken");

      const response = await fetch(
        `${BASE_URL}/Admin/Orders/${orderId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Could not update order status"
        );
      }

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === orderId
            ? { ...order, status: result.order.status }
            : order
        )
      );

      setMessage("Order status updated successfully!");
      setMessageType("success");
    } catch (err) {
      setMessage(err.message || "Failed to update status");
      setMessageType("error");
    } finally {
      setUpdatingId("");
    }
  };

  if (user.role !== "admin") {
    return (
      <main className="min-h-screen bg-[#F4F8F5] flex items-center justify-center p-6">
        <section className="bg-white rounded-2xl p-8 shadow-sm text-center">
          <h1 className="text-2xl font-bold text-red-600">
            Access Denied
          </h1>
          <p className="mt-2 text-gray-600">
            Only admins can access this page.
          </p>
          <Link
            to="/"
            className="inline-block mt-5 rounded-xl bg-teal-700 px-5 py-3 text-white"
          >
            Back to Store
          </Link>
        </section>
      </main>
    );
  }

  const pendingCount = orders.filter(
    (order) => (order.status || "Pending") === "Pending"
  ).length;

  const deliveredCount = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  return (
    <main className="min-h-screen bg-[#F4F8F5] px-4 py-8 md:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
              NOVA Administration
            </p>
            <h1 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
              Manage Orders
            </h1>
            <p className="mt-2 text-gray-500">
              View customer orders and update their status.
            </p>
          </div>

          <Link
            to="/admin"
            className="w-fit rounded-xl border border-gray-200 bg-white px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50"
          >
            ← Dashboard
          </Link>
        </header>

        {message && (
          <div
            role="status"
            className={`mb-5 rounded-xl border p-4 text-sm ${
              messageType === "success"
                ? "border-green-200 bg-green-50 text-green-700"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {message}
          </div>
        )}

        <section className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Total Orders</p>
            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              {orders.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Pending Orders</p>
            <h2 className="mt-2 text-3xl font-bold text-amber-600">
              {pendingCount}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Delivered Orders</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {deliveredCount}
            </h2>
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-5">
            <h2 className="text-lg font-bold text-gray-900">
              All Customer Orders
            </h2>
          </div>

          {loading ? (
            <div className="p-10 text-center text-gray-500">
              Loading orders...
            </div>
          ) : error ? (
            <div className="p-8 text-center">
              <p className="font-medium text-red-600">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-4 rounded-lg bg-teal-700 px-4 py-2 text-white"
              >
                Try Again
              </button>
            </div>
          ) : orders.length === 0 ? (
            <div className="p-10 text-center">
              <div className="mb-3 text-4xl">📦</div>
              <h3 className="font-bold text-gray-800">
                No orders found
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Customer orders will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-[#F8FAF9] text-xs uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-5 py-4">Order ID</th>
                    <th className="px-5 py-4">Product</th>
                    <th className="px-5 py-4">Customer</th>
                    <th className="px-5 py-4">Date</th>
                    <th className="px-5 py-4">Amount</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Details</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {orders.map((order, index) => {
                    const status = order.status || "Pending";
                    const orderId = order._id || order.id;

                    return (
                      <tr
                        key={orderId || index}
                        className="hover:bg-[#F8FAF9]"
                      >
                        <td className="whitespace-nowrap px-5 py-4 font-semibold text-gray-800">
                          #{String(orderId || index + 1).slice(-8)}
                        </td>

                        <td className="px-5 py-4">
                          <p className="font-medium text-gray-800">
                            {order.productName || "Product"}
                          </p>
                          <p className="mt-1 text-xs text-gray-500">
                            {order.productId || ""}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <p className="font-medium text-gray-800">
                            {order.customer?.name || "Customer"}
                          </p>
                          <p className="mt-1 text-xs text-gray-500">
                            {order.customer?.phone || ""}
                          </p>
                          <p className="mt-1 text-xs text-gray-500">
                            {order.customer?.city || ""}
                          </p>
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600">
                          {formatDate(order.createdAt)}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 font-semibold text-gray-900">
                          ₹{Number(order.price || 0).toLocaleString("en-IN")}
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex flex-col items-start gap-2">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(status)}`}
                            >
                              {status}
                            </span>

                            <select
                              aria-label={`Update order ${orderId} status`}
                              value={status}
                              disabled={updatingId === orderId}
                              onChange={(event) =>
                                handleStatusChange(
                                  orderId,
                                  event.target.value
                                )
                              }
                              className="max-w-[155px] rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-teal-600 disabled:opacity-50"
                            >
                              {STATUSES.map((item) => (
                                <option key={item} value={item}>
                                  {item}
                                </option>
                              ))}
                            </select>

                            {updatingId === orderId && (
                              <span className="text-xs text-gray-500">
                                Updating...
                              </span>
                            )}
                          </div>
                        </td>

                        <td className="whitespace-nowrap px-5 py-4">
                          <Link
  to={`/admin/orders/${order._id}`}
  className="rounded-lg bg-[#0E2A2B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#214849]"
>
  View Details
</Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
