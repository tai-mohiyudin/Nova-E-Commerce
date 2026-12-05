
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/categories", label: "Categories" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const ring =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2A2B]";

const Icon = ({ children }) => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

function Badge({ count }) {
  if (count <= 0) return null;

  return (
    <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FF7A59] px-1 text-[11px] font-bold text-[#0E2A2B]">
      {count}
    </span>
  );
}

function Header() {
  const navigate = useNavigate();

  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem("token"))
  );
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const updateCounts = () => {
      try {
        const cart = JSON.parse(localStorage.getItem("cart") || "[]");
        const wishlist = JSON.parse(
          localStorage.getItem("wishlist") || "[]"
        );

        setCartCount(Array.isArray(cart) ? cart.length : 0);
        setWishlistCount(Array.isArray(wishlist) ? wishlist.length : 0);
      } catch (error) {
        console.error("Error reading cart or wishlist:", error);
      }
    };

    const checkAuth = () => {
      const loggedIn = Boolean(localStorage.getItem("token"));
      let admin = false;

      try {
        const user = JSON.parse(localStorage.getItem("user") || "{}");
        admin = loggedIn && user.role === "admin";
      } catch {
        admin = false;
      }

      setIsLoggedIn(loggedIn);
      setIsAdmin(admin);
    };

    updateCounts();
    checkAuth();

    window.addEventListener("cartUpdated", updateCounts);
    window.addEventListener("wishlistUpdated", updateCounts);
    window.addEventListener("authUpdated", checkAuth);
    window.addEventListener("storage", updateCounts);
    window.addEventListener("storage", checkAuth);

    return () => {
      window.removeEventListener("cartUpdated", updateCounts);
      window.removeEventListener("wishlistUpdated", updateCounts);
      window.removeEventListener("authUpdated", checkAuth);
      window.removeEventListener("storage", updateCounts);
      window.removeEventListener("storage", checkAuth);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setIsLoggedIn(false);
    setIsAdmin(false);
    setMenuOpen(false);

    window.dispatchEvent(new Event("authUpdated"));
    navigate("/login");
  };

  const iconBtn = `relative flex h-11 w-11 items-center justify-center rounded-2xl text-[#0E2A2B] transition-colors hover:bg-[#DCEBE2] ${ring}`;

  return (
    <header
      className="sticky top-3 z-50 px-3 sm:px-6"
      style={{ fontFamily: "'Figtree', sans-serif" }}
    >
      <div className="mx-auto max-w-6xl rounded-3xl border border-white/80 bg-white/85 text-[#0E2A2B] shadow-[0_10px_40px_-16px_rgba(14,42,43,0.3)] backdrop-blur">

        {/* Main Header */}
        <div className="flex h-16 items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className={`shrink-0 rounded-lg font-['Bricolage_Grotesque',sans-serif] text-2xl font-extrabold tracking-tight ${ring}`}
          >
            NOVA<span className="text-[#FF7A59]">.</span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Main navigation"
          >
            {links.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `rounded-2xl px-3 py-2 text-sm font-medium transition-colors hover:bg-[#EEF4F0] lg:px-4 lg:text-[15px] ${
                    isActive
                      ? "bg-[#DCEBE2] font-semibold"
                      : "text-[#4F6667]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Side: Wishlist + Cart + Account */}
          <div className="flex shrink-0 items-center gap-1">
            {/* Wishlist */}
            <Link
              to="/wishlist"
              aria-label={`Wishlist, ${wishlistCount} items`}
              title="Wishlist"
              className={iconBtn}
            >
              <Icon>
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
              </Icon>
              <Badge count={wishlistCount} />
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              aria-label={`Cart, ${cartCount} items`}
              title="Cart"
              className={iconBtn}
            >
              <Icon>
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </Icon>
              <Badge count={cartCount} />
            </Link>

            {/* My Orders */}
            {isLoggedIn && (
              <Link
                to="/orders"
                onClick={() => setMenuOpen(false)}
                className="hidden whitespace-nowrap rounded-xl px-2 py-2 text-sm font-semibold text-[#0E2A2B] hover:bg-[#EEF4F0] lg:block"
              >
                My Orders
              </Link>
            )}

            {/* Admin Dashboard */}
            {isAdmin && (
              <button
                type="button"
                onClick={() => navigate("/admin")}
                className="hidden rounded-2xl bg-[#FF7A59] px-3 py-2.5 text-sm font-bold text-white hover:bg-[#ed6848] sm:block lg:px-4"
              >
                Dashboard
              </button>
            )}

            {/* Login / Logout */}
            {isLoggedIn ? (
              <button
                type="button"
                onClick={handleLogout}
                className={`ml-1 hidden rounded-2xl bg-[#0E2A2B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1F4A4C] sm:block ${ring}`}
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className={`ml-1 hidden rounded-2xl bg-[#0E2A2B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1F4A4C] sm:block ${ring}`}
              >
                Login
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className={`${iconBtn} md:hidden`}
            >
              <Icon>
                {menuOpen ? (
                  <path d="M18 6 6 18M6 6l12 12" />
                ) : (
                  <path d="M3 7h18M3 12h18M3 17h18" />
                )}
              </Icon>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav
            className="border-t border-[#D3E2DA] p-3 md:hidden"
            aria-label="Mobile navigation"
          >
            {links.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-2xl px-4 py-3 font-medium hover:bg-[#EEF4F0] ${
                    isActive
                      ? "bg-[#DCEBE2] font-semibold"
                      : "text-[#4F6667]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <Link
              to="/wishlist"
              onClick={() => setMenuOpen(false)}
              className="block rounded-2xl px-4 py-3 font-medium text-[#0E2A2B] hover:bg-[#EEF4F0]"
            >
              ♡ Wishlist ({wishlistCount})
            </Link>

            <Link
              to="/cart"
              onClick={() => setMenuOpen(false)}
              className="block rounded-2xl px-4 py-3 font-medium text-[#0E2A2B] hover:bg-[#EEF4F0]"
            >
              Cart ({cartCount})
            </Link>

            {isLoggedIn && (
              <Link
                to="/orders"
                onClick={() => setMenuOpen(false)}
                className="block rounded-2xl px-4 py-3 font-medium text-[#0E2A2B] hover:bg-[#EEF4F0]"
              >
                My Orders
              </Link>
            )}

            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setMenuOpen(false)}
                className="mt-2 block rounded-2xl bg-[#FF7A59] px-4 py-3 text-center font-semibold text-white"
              >
                Admin Dashboard
              </Link>
            )}

            {isLoggedIn ? (
              <button
                type="button"
                onClick={handleLogout}
                className="mt-2 block w-full rounded-2xl bg-[#0E2A2B] px-4 py-3 text-center font-semibold text-white hover:bg-[#1F4A4C]"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="mt-2 block rounded-2xl bg-[#0E2A2B] px-4 py-3 text-center font-semibold text-white"
              >
                Login
              </Link>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}

export default Header;
