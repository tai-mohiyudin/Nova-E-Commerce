import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main
      className="flex min-h-[85vh] items-center justify-center bg-[#EEF4F0] px-6 text-[#0E2A2B]"
      style={{ fontFamily: "'Figtree', sans-serif" }}
    >
      <div className="relative w-full max-w-xl overflow-hidden rounded-[2.5rem] bg-white p-12 text-center">
        <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#FBEFC8]" />
        <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[#DCEAF7]" />

        <p
          aria-hidden="true"
          className="relative font-['Bricolage_Grotesque',sans-serif] text-9xl font-extrabold leading-none tracking-tighter text-[#FF7A59]"
        >
          404
        </p>

        <h1 className="relative mt-4 font-['Bricolage_Grotesque',sans-serif] text-4xl font-bold tracking-tight">
          Page not found
        </h1>

        <p className="relative mt-3 text-[#4F6667]">
          The page you're looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="relative mt-8 inline-block rounded-2xl bg-[#0E2A2B] px-8 py-4 font-semibold text-white transition-colors hover:bg-[#1F4A4C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2A2B]"
        >
          Back Home
        </Link>
      </div>
    </main>
  );
}

export default NotFound;