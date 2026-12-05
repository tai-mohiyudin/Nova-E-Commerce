const display = "font-['Bricolage_Grotesque',sans-serif] tracking-tight";
const input =
  "mt-2 w-full rounded-2xl border border-[#D3E2DA] bg-[#EEF4F0] px-4 py-3.5 outline-none placeholder:text-[#5F7778] focus:border-[#0E2A2B]";
const label = "block text-sm font-semibold";

const info = [
  { title: "Email", text: "support@nova.com", bg: "#DCEBE2" },
  { title: "Phone", text: "+91 98765 43210", bg: "#FBEFC8" },
  { title: "Visit", text: "Ahmedabad, Gujarat", bg: "#DCEAF7" },
];

function Contact() {
  return (
    <main
      className="min-h-screen bg-[#EEF4F0] text-[#0E2A2B]"
      style={{ fontFamily: "'Figtree', sans-serif" }}
    >
      <section className="mx-auto max-w-6xl px-3 pb-20 pt-10 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <h1
              className={`${display} text-5xl font-extrabold leading-[1] sm:text-7xl`}
            >
              Let's talk.
            </h1>

            <p className="mt-6 max-w-md text-lg leading-8 text-[#4F6667]">
              Have a question about a product, order, delivery or anything
              else? Send us a message.
            </p>

            <div className="mt-10 grid gap-3">
              {info.map((i) => (
                <div
                  key={i.title}
                  className="rounded-3xl p-5"
                  style={{ backgroundColor: i.bg }}
                >
                  <p className="text-sm text-[#4F6667]">{i.title}</p>
                  <p className={`${display} text-xl font-bold`}>{i.text}</p>
                </div>
              ))}
            </div>
          </div>

          <form className="h-fit rounded-[2.5rem] bg-white p-8 sm:p-10">
            <div className="space-y-5">
              <div>
                <label htmlFor="name" className={label}>
                  Your Name
                </label>
                <input id="name" placeholder="Your Name" className={input} />
              </div>

              <div>
                <label htmlFor="email" className={label}>
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="Email Address"
                  className={input}
                />
              </div>

              <div>
                <label htmlFor="subject" className={label}>
                  Subject
                </label>
                <input id="subject" placeholder="Subject" className={input} />
              </div>

              <div>
                <label htmlFor="message" className={label}>
                  Your Message
                </label>
                <textarea
                  id="message"
                  rows="6"
                  placeholder="Your Message"
                  className={input}
                />
              </div>

              <button
                type="button"
                className="w-full rounded-2xl bg-[#0E2A2B] py-4 font-semibold text-white transition-colors hover:bg-[#1F4A4C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2A2B]"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Contact;