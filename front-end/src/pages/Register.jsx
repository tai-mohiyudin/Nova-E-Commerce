import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../../api";

const input =
  "mt-2 w-full rounded-2xl border border-[#D3E2DA] bg-[#EEF4F0] px-4 py-3.5 outline-none placeholder:text-[#5F7778] focus:border-[#0E2A2B]";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await registerUser(form);

      if (response.status) {
        navigate("/login");
      } else {
        setMessage(response.message);
      }
    } catch (error) {
      setMessage("Registration failed");
    }
  };

  return (
    <main
      className="mx-auto grid min-h-[85vh] max-w-6xl gap-4 px-3 py-10 text-[#0E2A2B] sm:px-6 lg:grid-cols-2"
      style={{ fontFamily: "'Figtree', sans-serif" }}
    >
      {/* Form */}
      <div className="flex items-center rounded-[2.5rem] bg-white p-8 sm:p-12">
        <div className="w-full">
          <h1 className="font-['Bricolage_Grotesque',sans-serif] text-4xl font-extrabold tracking-tight">
            Join NOVA
          </h1>

          <p className="mt-2 text-[#4F6667]">
            Create your account and start shopping.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold">
                Full name
              </label>
              <input
                id="name"
                name="name"
                placeholder="Full name"
                value={form.name}
                onChange={handleChange}
                className={input}
              />
            </div>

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
              />
            </div>

            {message && (
              <p role="alert" className="text-sm font-medium text-[#B3261E]">
                {message}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-2xl bg-[#0E2A2B] py-4 font-semibold text-white transition-colors hover:bg-[#1F4A4C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2A2B]"
            >
              Create Account
            </button>
          </form>

          <p className="mt-6 text-sm text-[#4F6667]">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-bold text-[#0E2A2B] underline underline-offset-4"
            >
              Login
            </Link>
          </p>
        </div>
      </div>

      {/* Brand panel */}
      <div className="relative hidden overflow-hidden rounded-[2.5rem] bg-[#FBEFC8] p-12 lg:flex lg:flex-col lg:justify-end">
        <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-white/60" />
        <div className="absolute bottom-48 right-16 h-24 w-24 rounded-full bg-[#DCEAF7]" />
        <div className="absolute right-12 top-12 h-16 w-16 rounded-2xl bg-[#FF7A59]" />

        <h2 className="relative font-['Bricolage_Grotesque',sans-serif] text-6xl font-extrabold leading-[1] tracking-tight">
          Technology for your lifestyle.
        </h2>
      </div>
    </main>
  );
}

export default Register;