import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { loginUser } from "../../api";

const input =
  "mt-2 w-full rounded-2xl border border-[#D3E2DA] bg-[#EEF4F0] px-4 py-3.5 outline-none placeholder:text-[#5F7778] focus:border-[#0E2A2B]";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await loginUser(form);

    if (response.status) {
  localStorage.setItem("user", JSON.stringify(response.user));
  localStorage.setItem("token", response.token);

  // Header ko turant update karo
  window.dispatchEvent(new Event("authUpdated"));

  // Buy Now se aaye ho to checkout par wapas jao
  const redirectTo = location.state?.from;

  if (redirectTo && redirectTo.startsWith("/checkout/")) {
    navigate(redirectTo, { replace: true });
  } else {
    navigate("/", { replace: true });
  }
} else {
  setMessage(response.message || "Invalid email or password");
}
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className="mx-auto grid min-h-[85vh] max-w-6xl gap-4 px-3 py-10 text-[#0E2A2B] sm:px-6 lg:grid-cols-2"
      style={{ fontFamily: "'Figtree', sans-serif" }}
    >
      <div className="relative hidden overflow-hidden rounded-[2.5rem] bg-[#DCEBE2] p-12 lg:flex lg:flex-col lg:justify-end">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/60" />
        <div className="absolute right-24 top-40 h-24 w-24 rounded-full bg-[#FBEFC8]" />
        <div className="absolute left-12 top-12 h-16 w-16 rounded-2xl bg-[#FF7A59]" />

        <h2 className="relative font-['Bricolage_Grotesque',sans-serif] text-6xl font-extrabold leading-[1] tracking-tight">
          Welcome back.
        </h2>

        <p className="relative mt-4 max-w-xs text-[#4F6667]">
          Access your account and continue shopping.
        </p>
      </div>

      <div className="flex items-center rounded-[2.5rem] bg-white p-8 sm:p-12">
        <div className="w-full">
          <h1 className="font-['Bricolage_Grotesque',sans-serif] text-4xl font-extrabold tracking-tight">
            Login to NOVA
          </h1>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold">
                Email address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                className={input}
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold">
                Password
              </label>

              <input
                id="password"
                name="password"
                type="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                className={input}
                required
              />
            </div>

            {message && (
              <p role="alert" className="text-sm font-medium text-[#B3261E]">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-[#0E2A2B] py-4 font-semibold text-white transition-colors hover:bg-[#1F4A4C] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="mt-6 text-sm text-[#4F6667]">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-bold text-[#0E2A2B] underline underline-offset-4"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default Login;