
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const BASE_URL = "https://nova-e-commerce-91we.onrender.com/api/v1";

function Checkout() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  useEffect(() => {
    const token =
      localStorage.getItem("token") ||
      localStorage.getItem("authToken");

    if (!token) {
      navigate("/login", {
        replace: true,
        state: { from: `/checkout/${id}` },
      });
      return;
    }

    const fetchProduct = async () => {
      try {
        setLoading(true);

        const response = await fetch(`${BASE_URL}/Products`);

        if (!response.ok) {
          throw new Error("Products fetch nahi ho sake.");
        }

        const result = await response.json();

        const products = Array.isArray(result)
          ? result
          : Array.isArray(result.data)
          ? result.data
          : Array.isArray(result.products)
          ? result.products
          : [];

        const selectedProduct = products.find(
          (item) => String(item._id) === String(id)
        );

        setProduct(selectedProduct || null);
      } catch (error) {
        console.error("Checkout product error:", error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, navigate]);

  const handleChange = (e) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  // PLACE ORDER button now opens the Payment page.
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setMessage("");

    if (!product) {
      setMessage("Product select nahi hua.");
      return;
    }

    if (
      !form.name.trim() ||
      !form.phone.trim() ||
      !form.address.trim() ||
      !form.city.trim() ||
      !form.pincode.trim()
    ) {
      setMessage("Saari delivery details fill karo.");
      return;
    }

    if (!/^[0-9]{10}$/.test(form.phone.trim())) {
      setMessage("Valid 10-digit phone number enter karo.");
      return;
    }

    if (!/^[0-9]{6}$/.test(form.pincode.trim())) {
      setMessage("Valid 6-digit pincode enter karo.");
      return;
    }

    const token =
      localStorage.getItem("token") ||
      localStorage.getItem("authToken");

    if (!token) {
      navigate("/login", {
        state: { from: `/checkout/${product._id}` },
      });
      return;
    }

    setPlacingOrder(true);

    // Send product and delivery details to Payment page.
    navigate("/payment", {
      state: {
        productId: product._id,
        customer: {
          name: form.name.trim(),
          phone: form.phone.trim(),
          address: form.address.trim(),
          city: form.city.trim(),
          pincode: form.pincode.trim(),
        },
      },
    });
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#EEF4F0] text-[#0E2A2B]">
        Loading checkout...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#EEF4F0] p-6 text-[#0E2A2B]">
        <h1 className="text-3xl font-bold">Product not found</h1>

        <p className="text-center text-[#4F6667]">
          Is product ki details nahi mili. Products page se dobara select karo.
        </p>

        <Link
          to="/products"
          className="rounded-xl bg-[#0E2A2B] px-6 py-3 text-white"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  const price = Number(product.price) || 0;

  return (
    <div className="min-h-screen bg-[#EEF4F0] px-4 py-10 text-[#0E2A2B] sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Link
          to={`/products/${product._id}`}
          className="mb-6 inline-block text-sm text-[#4F6667] hover:text-[#0E2A2B]"
        >
          ← Back to Product
        </Link>

        <h1 className="mb-2 text-3xl font-bold sm:text-4xl">
          Checkout
        </h1>

        <p className="mb-8 text-[#4F6667]">
          Enter your delivery details and continue to payment.
        </p>

        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <form
            onSubmit={handlePlaceOrder}
            className="rounded-3xl border border-[#D3E2DA] bg-white p-6 sm:p-8"
          >
            <h2 className="mb-6 text-xl font-bold">
              Delivery Information
            </h2>

            {message && (
              <div
                role="alert"
                className="mb-5 break-words rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                {message}
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold">
                  Full Name
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  className="w-full rounded-xl border border-[#D3E2DA] px-4 py-3 outline-none focus:border-[#0E2A2B]"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold">
                  Phone Number
                </label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  inputMode="numeric"
                  maxLength={10}
                  autoComplete="tel"
                  className="w-full rounded-xl border border-[#D3E2DA] px-4 py-3 outline-none focus:border-[#0E2A2B]"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold">
                  Full Address
                </label>
                <textarea
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="House number, street, area"
                  rows={3}
                  autoComplete="street-address"
                  className="w-full rounded-xl border border-[#D3E2DA] px-4 py-3 outline-none focus:border-[#0E2A2B]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  City
                </label>
                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="Enter city"
                  autoComplete="address-level2"
                  className="w-full rounded-xl border border-[#D3E2DA] px-4 py-3 outline-none focus:border-[#0E2A2B]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Pincode
                </label>
                <input
                  name="pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  placeholder="6-digit pincode"
                  inputMode="numeric"
                  maxLength={6}
                  autoComplete="postal-code"
                  className="w-full rounded-xl border border-[#D3E2DA] px-4 py-3 outline-none focus:border-[#0E2A2B]"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={placingOrder}
              className="mt-8 w-full rounded-xl bg-[#0E2A2B] px-6 py-4 font-semibold text-white transition hover:bg-[#194344] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {placingOrder
                ? "Opening Payment..."
                : "Place Order →"}
            </button>

            <p className="mt-3 text-center text-xs text-[#4F6667]">
              Next, choose Razorpay or Cash on Delivery.
            </p>
          </form>

          <div className="h-fit rounded-3xl border border-[#D3E2DA] bg-white p-6 sm:p-8">
            <h2 className="mb-6 text-xl font-bold">Your Order</h2>

            <div className="mb-6 flex gap-4">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-[#F4F7F4] p-2">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="min-w-0">
                <h3 className="break-words font-semibold">
                  {product.name}
                </h3>
                <p className="mt-2 font-bold">
                  ₹{price.toLocaleString("en-IN")}
                </p>
                <p className="mt-1 text-sm text-[#4F6667]">
                  Quantity: 1
                </p>
              </div>
            </div>

            <div className="space-y-4 border-t border-[#D3E2DA] pt-5">
              <div className="flex justify-between gap-4 text-[#4F6667]">
                <span>Subtotal</span>
                <span>₹{price.toLocaleString("en-IN")}</span>
              </div>

              <div className="flex justify-between gap-4 text-[#4F6667]">
                <span>Delivery</span>
                <span className="font-semibold text-[#0E2A2B]">
                  FREE
                </span>
              </div>

              <div className="flex justify-between gap-4 border-t border-[#D3E2DA] pt-4 text-lg font-bold">
                <span>Total</span>
                <span>₹{price.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <p className="mt-5 text-xs leading-5 text-[#4F6667]">
              This summary includes only the product you selected using Buy Now.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
