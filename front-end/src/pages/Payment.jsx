import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const API = "https://nova-e-commerce-91we.onrender.com/api/v1";

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function Payment() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const productId = state?.productId;
  const customer = state?.customer;

  const [method, setMethod] = useState("Razorpay");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function request(url, body) {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", { state: { from: "/payment" } });
      throw new Error("Please login before payment.");
    }

    const response = await fetch(`${API}${url}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok || !data.status) {
      throw new Error(data.message || "Request failed");
    }

    return data;
  }

  async function payOnline() {
    const loaded = await loadRazorpayScript();

    if (!loaded) {
      throw new Error("Razorpay Checkout load nahi hua. Internet check karo.");
    }

    // Server creates the Razorpay order using the product's database price.
    const data = await request("/CreateRazorpayOrder", { productId });

    return new Promise((resolve, reject) => {
      const checkout = new window.Razorpay({
        key: data.key,
        order_id: data.razorpayOrder.id,
        amount: data.razorpayOrder.amount,
        currency: data.razorpayOrder.currency,
        name: "NOVA E-Commerce",
        description: data.product.name,
        prefill: {
          name: customer.name,
          contact: customer.phone,
        },
        handler: async (response) => {
          try {
            const verified = await request("/VerifyRazorpayPayment", {
              ...response,
              productId,
              customer,
            });

            resolve(verified);
          } catch (err) {
            reject(err);
          }
        },
        modal: {
          ondismiss: () => reject(new Error("Payment window closed.")),
        },
        theme: {
          color: "#0E2A2B",
        },
      });

      checkout.on("payment.failed", (response) => {
        reject(
          new Error(
            response.error?.description || "Payment failed. Please retry."
          )
        );
      });

      checkout.open();
    });
  }

  async function placeCODOrder() {
    // This assumes your existing CreateOrder controller accepts
    // productId, productName, price and customer.
    const productResponse = await fetch(`${API}/Products`);
    const products = await productResponse.json();

    const list = Array.isArray(products)
      ? products
      : products.products || products.data || [];

    const product = list.find(
      (item) => String(item._id) === String(productId)
    );

    if (!product) {
      throw new Error("Product nahi mila. Please checkout again.");
    }

    return request("/CreateOrder", {
      productId: product._id,
      productName: product.name,
      price: product.price,
      customer,
      paymentMethod: "COD",
    });
  }

  async function handlePayment() {
    setError("");

    if (!productId || !customer) {
      setError("Checkout details missing hain. Product page se dobara checkout karo.");
      return;
    }

    setLoading(true);

    try {
      if (method === "Razorpay") {
        await payOnline();
      } else {
        await placeCODOrder();
      }

      navigate("/orders", {
        state: { refreshOrders: true },
      });
    } catch (err) {
      setError(err.message || "Kuch galat hua. Please dobara try karo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#EEF4F0] px-4 py-12 text-[#0E2A2B]">
      <div className="mx-auto max-w-xl rounded-3xl border border-[#D3E2DA] bg-white p-6 shadow-sm sm:p-9">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#4F6667]">
          NOVA CHECKOUT
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          Choose payment
        </h1>

        <p className="mt-2 text-sm text-[#4F6667]">
          Secure checkout for your order.
        </p>

        <div className="mt-7 space-y-3">
          <button
            type="button"
            onClick={() => setMethod("Razorpay")}
            className={`w-full rounded-2xl border p-4 text-left ${
              method === "Razorpay"
                ? "border-[#0E2A2B] bg-[#EEF4F0]"
                : "border-[#D3E2DA]"
            }`}
          >
            <span className="font-semibold">Online Payment</span>
            <span className="mt-1 block text-sm text-[#4F6667]">
              UPI, cards and other methods supported by Razorpay
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMethod("COD")}
            className={`w-full rounded-2xl border p-4 text-left ${
              method === "COD"
                ? "border-[#0E2A2B] bg-[#EEF4F0]"
                : "border-[#D3E2DA]"
            }`}
          >
            <span className="font-semibold">Cash on Delivery</span>
            <span className="mt-1 block text-sm text-[#4F6667]">
              Pay when your order arrives.
            </span>
          </button>
        </div>

        {error && (
          <p className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <button
          type="button"
          onClick={handlePayment}
          disabled={loading}
          className="mt-7 w-full rounded-xl bg-[#0E2A2B] px-5 py-4 font-semibold text-white transition hover:bg-[#214849] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading
            ? "Please wait..."
            : method === "COD"
            ? "Place COD Order"
            : "Pay Securely"}
        </button>

        <p className="mt-4 text-center text-xs text-[#4F6667]">
          Your payment details are handled by Razorpay Checkout.
        </p>
      </div>
    </main>
  );
}