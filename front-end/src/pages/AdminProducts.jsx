
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const BASE_URL = "https://nova-e-commerce-91we.onrender.com/api/v1";

export default function AdminProducts() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const token =
    localStorage.getItem("token") ||
    localStorage.getItem("authToken");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    name: "",
    price: "",
    description: "",
    image: "",
    categoryID: "",
  };

  const [form, setForm] = useState(emptyForm);

  async function loadProducts() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${BASE_URL}/Products`);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Products load nahi hue");
      }

      const list = Array.isArray(result)
        ? result
        : result.data || result.products || [];

      setProducts(list);
    } catch (err) {
      setError(err.message || "Server se connect nahi hua");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const url = editingId
        ? `${BASE_URL}/UpdateProduct/${editingId}`
        : `${BASE_URL}/CreateProduct`;

      const response = await fetch(url, {
        method: editingId ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Product save nahi hua");
      }

      setForm(emptyForm);
      setEditingId(null);
      await loadProducts();
    } catch (err) {
      setError(err.message || "Kuch problem hui");
    } finally {
      setSaving(false);
    }
  }

  function startEdit(product) {
    setEditingId(product._id);
    setForm({
      name: product.name || "",
      price: product.price ?? "",
      description: product.description || "",
      image: product.image || "",
      categoryID: product.categoryID?._id || product.categoryID || "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id) {
    if (!window.confirm("Kya tum ye product delete karna chahte ho?")) {
      return;
    }

    setError("");

    try {
      const response = await fetch(`${BASE_URL}/DeleteProduct/${id}`, {
        method: "DELETE",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Product delete nahi hua");
      }

      await loadProducts();
    } catch (err) {
      setError(err.message || "Delete karte waqt problem hui");
    }
  }

  if (user.role !== "admin") {
    return (
      <main className="min-h-screen bg-[#EEF4F0] p-8 text-center">
        <h1 className="text-2xl font-bold text-[#0E2A2B]">
          Access Denied
        </h1>
        <Link to="/" className="mt-4 inline-block text-teal-700">
          Back to Store
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#EEF4F0] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Link to="/admin" className="text-sm font-semibold text-teal-700">
          ← Admin Dashboard
        </Link>

        <h1 className="mt-4 text-3xl font-bold text-[#0E2A2B]">
          Manage Products
        </h1>
        <p className="mt-2 text-gray-600">
          Apne store ke products add, edit aur delete kar.
        </p>

        {error && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="mt-8 grid gap-4 rounded-2xl border border-[#D3E2DA] bg-white p-5 md:grid-cols-2 md:p-7"
        >
          <h2 className="text-xl font-bold text-[#0E2A2B] md:col-span-2">
            {editingId ? "Edit Product" : "Add New Product"}
          </h2>

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Product name"
            required
            className="rounded-xl border border-[#D3E2DA] p-3 outline-none focus:border-teal-700"
          />

          <input
            name="price"
            type="number"
            min="0"
            value={form.price}
            onChange={handleChange}
            placeholder="Price"
            required
            className="rounded-xl border border-[#D3E2DA] p-3 outline-none focus:border-teal-700"
          />

          <input
            name="image"
            value={form.image}
            onChange={handleChange}
            placeholder="Image URL"
            className="rounded-xl border border-[#D3E2DA] p-3 outline-none focus:border-teal-700"
          />

          <input
            name="categoryID"
            value={form.categoryID}
            onChange={handleChange}
            placeholder="Category ID"
            required
            className="rounded-xl border border-[#D3E2DA] p-3 outline-none focus:border-teal-700"
          />

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Product description"
            rows="3"
            className="rounded-xl border border-[#D3E2DA] p-3 outline-none focus:border-teal-700 md:col-span-2"
          />

          <div className="flex flex-wrap gap-3 md:col-span-2">
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#0E2A2B] px-6 py-3 font-semibold text-white hover:bg-teal-900 disabled:opacity-60"
            >
              {saving
                ? "Saving..."
                : editingId
                ? "Update Product"
                : "Add Product"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(emptyForm);
                }}
                className="rounded-xl border border-[#D3E2DA] px-6 py-3 font-semibold text-[#0E2A2B]"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-[#0E2A2B]">
            All Products ({products.length})
          </h2>

          {loading ? (
            <p className="mt-5 text-gray-600">Loading products...</p>
          ) : products.length === 0 ? (
            <p className="mt-5 text-gray-600">Abhi koi product nahi mila.</p>
          ) : (
            <div className="mt-5 overflow-x-auto rounded-2xl border border-[#D3E2DA] bg-white">
              <table className="w-full min-w-[650px] text-left">
                <thead className="bg-[#E4EEE7] text-[#0E2A2B]">
                  <tr>
                    <th className="p-4">Product</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product._id} className="border-t border-[#D3E2DA]">
                      <td className="p-4">
                        <p className="font-semibold text-[#0E2A2B]">
                          {product.name}
                        </p>
                        <p className="mt-1 max-w-xs truncate text-sm text-gray-500">
                          {product.description}
                        </p>
                      </td>
                      <td className="p-4 font-semibold">
                        ₹{Number(product.price).toLocaleString("en-IN")}
                      </td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => startEdit(product)}
                            className="rounded-lg border border-[#D3E2DA] px-3 py-2 text-sm font-semibold text-teal-800 hover:bg-[#EEF4F0]"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(product._id)}
                            className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-100"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
