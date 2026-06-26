export default function Contact() {
  return (
    <section id="contact" className="section py-20">
      <div className="glass rounded-[32px] overflow-hidden">

        <div className="grid lg:grid-cols-2">

          {/* LEFT */}

          <div className="p-10 lg:p-14">

            <span className="glass px-4 py-2 rounded-full text-[#FFC801] text-sm uppercase tracking-widest">
              Contact
            </span>

            <h2 className="text-5xl font-bold mt-8">
              Let's Build
              <br />
              AI Together
            </h2>

            <p className="mt-6 text-[#D9E8E2] leading-8">
              Whether you're building your first AI product or scaling
              enterprise automation, we'd love to hear from you.
            </p>

            <div className="mt-12 space-y-8">

              <div>
                <p className="text-[#FFC801] text-sm uppercase">
                  Email
                </p>

                <h3 className="mt-2 text-xl">
                  hello@nexusai.com
                </h3>
              </div>

              <div>
                <p className="text-[#FFC801] text-sm uppercase">
                  Phone
                </p>

                <h3 className="mt-2 text-xl">
                  +91 98765 43210
                </h3>
              </div>

              <div>
                <p className="text-[#FFC801] text-sm uppercase">
                  Office
                </p>

                <h3 className="mt-2 text-xl">
                  Noida, India
                </h3>
              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div className="p-10 lg:p-14 bg-white/5">

            <form className="space-y-6">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-4 outline-none"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-4 outline-none"
              />

              <textarea
                rows="6"
                placeholder="Your Message"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-4 outline-none resize-none"
              />

              <button
                type="submit"
                className="w-full rounded-full bg-[#FFC801] text-black py-4 font-semibold hover:scale-105 duration-300"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}