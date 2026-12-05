const shop = ["All Products", "Electronics", "Laptops", "Audio", "Smart Gadgets"];
const company = [
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Careers", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms & Conditions", href: "#" },
];

const link =
  "text-[#4F6667] transition-colors hover:text-[#0E2A2B] rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2A2B]";

function Footer() {
  return (
    <footer
      className="mt-10 overflow-hidden rounded-t-[2.5rem] bg-white text-[#0E2A2B]"
      style={{ fontFamily: "'Figtree', sans-serif" }}
    >
      <div className="mx-auto max-w-6xl px-6 pt-16">
        {/* Newsletter */}
        <div className="grid items-center gap-8 rounded-3xl bg-[#FBEFC8] p-8 md:grid-cols-2 md:p-12">
          <div>
            <h2 className="font-['Bricolage_Grotesque',sans-serif] text-3xl font-bold tracking-tight md:text-4xl">
              Get 10% off your first order.
            </h2>
            <p className="mt-2 text-[#4F6667]">
              Subscribe for new products, offers and updates.
            </p>
          </div>

          <div className="flex w-full gap-2">
            <input
              type="email"
              aria-label="Email address"
              placeholder="Your email address"
              className="min-w-0 flex-1 rounded-2xl border border-transparent bg-white px-5 py-3.5 text-sm outline-none placeholder:text-[#5F7778] focus:border-[#0E2A2B]"
            />
            <button className="rounded-2xl bg-[#0E2A2B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1F4A4C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2A2B]">
              Subscribe
            </button>
          </div>
        </div>

        {/* Columns */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-['Bricolage_Grotesque',sans-serif] text-2xl font-extrabold tracking-tight">
              NOVA<span className="text-[#FF7A59]">.</span>
            </p>
            <p className="mt-4 max-w-xs text-sm leading-6 text-[#4F6667]">
              Premium electronics and smart technology for modern everyday life.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Shop</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              {shop.map((label) => (
                <a key={label} href="/products" className={link}>
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold">Company</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              {company.map((item) => (
                <a key={item.label} href={item.href} className={link}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold">Contact</h3>
            <div className="mt-4 space-y-3 text-sm text-[#4F6667]">
              <p>Ahmedabad, Gujarat</p>
              <p>support@nova.com</p>
              <p>+91 98765 43210</p>
              <p>Mon – Sat, 10:00 AM – 7:00 PM</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-[#D3E2DA] py-6 text-xs text-[#4F6667] sm:flex-row">
          <p>© 2026 NOVA Technology. All rights reserved.</p>
          <p>Built for modern technology.</p>
        </div>
      </div>

      {/* Oversized wordmark */}
      <p
        aria-hidden="true"
        className="select-none text-center font-['Bricolage_Grotesque',sans-serif] text-[24vw] font-extrabold leading-[0.8] tracking-tighter text-[#DCEBE2] sm:text-[18vw]"
      >
        NOVA
      </p>
    </footer>
  );
}

export default Footer;