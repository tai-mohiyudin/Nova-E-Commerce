import { Link } from "react-router-dom";

const display = "font-['Bricolage_Grotesque',sans-serif] tracking-tight";

const values = [
  {
    title: "Quality",
    text: "Carefully selected technology and electronics for everyday use.",
    bg: "#DCEBE2",
  },
  {
    title: "Innovation",
    text: "Discover modern products built around the latest technology.",
    bg: "#FBEFC8",
  },
  {
    title: "Experience",
    text: "A simple, premium and convenient shopping experience.",
    bg: "#DCEAF7",
  },
];

function About() {
  return (
    <main
      className="min-h-screen bg-[#EEF4F0] text-[#0E2A2B]"
      style={{ fontFamily: "'Figtree', sans-serif" }}
    >
      <section className="mx-auto max-w-6xl px-3 pb-20 pt-10 sm:px-6">
        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-[2.5rem] bg-white p-8 sm:p-14">
            <h1
              className={`${display} text-5xl font-extrabold leading-[1] sm:text-7xl`}
            >
              Technology designed for modern life.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-[#4F6667]">
              NOVA is a modern electronics store focused on bringing premium
              technology, smart devices and accessories together in one place.
            </p>

            <Link
              to="/products"
              className="mt-8 inline-block rounded-2xl bg-[#0E2A2B] px-8 py-4 font-semibold text-white transition-colors hover:bg-[#1F4A4C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2A2B]"
            >
              Shop products
            </Link>
          </div>

          <div
            aria-hidden="true"
            className="relative hidden overflow-hidden rounded-[2.5rem] bg-[#DCEBE2] lg:block"
          >
            <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-white/60" />
            <div className="absolute bottom-16 left-10 h-28 w-28 rounded-full bg-[#FBEFC8]" />
            <div className="absolute bottom-10 right-12 h-20 w-20 rounded-3xl bg-[#FF7A59]" />
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {values.map((v) => (
            <div
              key={v.title}
              className="rounded-[2rem] p-8"
              style={{ backgroundColor: v.bg }}
            >
              <h2 className={`${display} text-2xl font-bold`}>{v.title}</h2>
              <p className="mt-3 leading-7 text-[#4F6667]">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default About;