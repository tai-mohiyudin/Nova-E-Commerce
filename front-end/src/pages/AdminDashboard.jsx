
import { Link, useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#EEF4F0] p-8">
      <h1 className="mb-8 text-3xl font-bold text-[#0E2A2B]">
        Admin Dashboard
      </h1>

      <div className="flex flex-wrap gap-4">
        <button
          onClick={() => navigate("/admin/products")}
          className="rounded-xl bg-[#0E2A2B] px-6 py-3 font-semibold text-white hover:bg-[#234849]"
        >
          Manage Products
        </button>

        <button
          onClick={() => navigate("/admin/orders")}
          className="rounded-xl bg-[#FF7A59] px-6 py-3 font-semibold text-white hover:opacity-90"
        >
          Manage Orders
        </button>
        <button
          onClick={() => navigate("/")}
          className="rounded-xl border border-[#D3E2DA] bg-white px-6 py-3 font-semibold text-[#0E2A2B] hover:bg-gray-50"
        >
          Back to Website
        </button>
      </div>
    </div>
  );
}
