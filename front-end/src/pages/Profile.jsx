import { Link, useNavigate } from "react-router-dom";

const body = { fontFamily: "'Figtree', sans-serif" };
const display = "font-['Bricolage_Grotesque',sans-serif] tracking-tight";
const ring =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2A2B]";

const shortcuts = [
  { to: "/orders", title: "My Orders", text: "Track your purchases", bg: "#DCEBE2" },
  { to: "/wishlist", title: "Wishlist", text: "Your saved products", bg: "#FADFD8" },
  { to: "/cart", title: "Cart", text: "Items ready to buy", bg: "#FBEFC8" },
];

function Profile() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) {
    return (
      <main
        className="flex min-h-[80vh] items-center justify-center bg-[#EEF4F0] px-6 text-[#0E2A2B]"
        style={body}
      >
        <div className="rounded-[2.5rem] bg-white p-12 text-center">
          <h1 className={`${display} text-3xl font-bold`}>Please login</h1>

          <Link
            to="/login"
            className={`mt-8 inline-block rounded-2xl bg-[#0E2A2B] px-8 py-4 font-semibold text-white transition-colors hover:bg-[#1F4A4C] ${ring}`}
          >
            Login
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#EEF4F0] text-[#0E2A2B]" style={body}>
      <section className="mx-auto max-w-4xl px-3 pb-20 pt-10 sm:px-6">
        <div className="flex flex-col gap-6 rounded-[2.5rem] bg-white p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="flex items-center gap-5">
            <div
              aria-hidden="true"
              className={`${display} flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-[#FF7A59] text-4xl font-extrabold`}
            >
              {user.name?.charAt(0)?.toUpperCase()}
            </div>

            <div className="min-w-0">
              <h1 className={`${display} text-3xl font-extrabold`}>
                {user.name}
              </h1>
              <p className="mt-1 truncate text-[#4F6667]">{user.email}</p>
            </div>
          </div>

          <button
            onClick={logout}
            className={`min-h-12 rounded-2xl bg-[#0E2A2B] px-7 font-semibold text-white transition-colors hover:bg-[#1F4A4C] ${ring}`}
          >
            Logout
          </button>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {shortcuts.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              style={{ backgroundColor: s.bg }}
              className={`group flex min-h-[9rem] flex-col justify-between rounded-3xl p-6 transition-transform hover:-translate-y-1 ${ring}`}
            >
              <span className="flex h-10 w-10 items-center justify-center self-end rounded-xl bg-white transition-colors group-hover:bg-[#0E2A2B] group-hover:text-white">
                →
              </span>

              <div>
                <h2 className={`${display} text-xl font-bold`}>{s.title}</h2>
                <p className="text-sm text-[#4F6667]">{s.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Profile;