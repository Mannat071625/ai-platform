export default function Footer() {
  return (
    <footer className="section pt-8 pb-10">

      <div className="glass rounded-[28px] p-10">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Logo */}

          <div>

            <h2 className="text-3xl font-bold">
              NEXUS AI
            </h2>

            <p className="mt-5 text-[#D9E8E2] leading-8">
              Building modern AI solutions for startups,
              developers and enterprises.
            </p>

          </div>

          {/* Navigation */}

          <div>

            <h3 className="text-xl font-semibold">
              Navigation
            </h3>

            <div className="mt-5 flex flex-col gap-4">

              <a href="#hero">Home</a>

              <a href="#features">Features</a>

              <a href="#pricing">Pricing</a>

              <a href="#testimonials">Testimonials</a>

              <a href="#contact">Contact</a>

            </div>

          </div>

          {/* Social */}

          <div>

            <h3 className="text-xl font-semibold">
              Connect
            </h3>

            <div className="mt-5 flex flex-col gap-4">

              <a href="#">
                GitHub
              </a>

              <a href="#">
                LinkedIn
              </a>

              <a href="#">
                Twitter
              </a>

            </div>

          </div>

        </div>

        <div className="mt-10 pt-8 border-t border-white/10 text-center text-[#D9E8E2]">

          © 2026 Nexus AI. Built with React & Tailwind CSS.

        </div>

      </div>

    </footer>
  );
}