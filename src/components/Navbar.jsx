import { useState } from "react";

const links = [
  { name: "Features", href: "#features" },
  { name: "Pricing", href: "#pricing" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-5 z-50">

      <div className="section">

        <nav className="glass h-16 rounded-full flex items-center justify-between px-7">

          {/* Logo */}

          <a
            href="#hero"
            className="flex items-center gap-3"
          >

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#FFC801] to-[#FF9932] text-black font-bold text-sm shadow-lg">

              AI

            </div>

            <div>

              <h2 className="text-lg font-bold tracking-wide">

                NEXUS AI

              </h2>

              <p className="text-[11px] text-[#D9E8E2]">

                Automation Platform

              </p>

            </div>

          </a>

          {/* Desktop */}

          <div className="hidden md:flex items-center gap-10">

            {links.map((link) => (

              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#D9E8E2] transition hover:text-[#FFC801]"
              >

                {link.name}

              </a>

            ))}

          </div>

          {/* CTA */}

          <button className="hidden md:flex items-center rounded-full bg-gradient-to-r from-[#FFC801] to-[#FF9932] px-6 py-3 text-sm font-semibold text-black shadow-lg transition-all duration-300 hover:-translate-y-1">

            Get Started

          </button>

          {/* Mobile */}

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-3xl leading-none"
          >

            ☰

          </button>

        </nav>

        {open && (

          <div className="glass mt-4 rounded-3xl p-6 md:hidden">

            <div className="flex flex-col gap-5">

              {links.map((link) => (

                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-lg text-[#D9E8E2] hover:text-[#FFC801]"
                >

                  {link.name}

                </a>

              ))}

              <button className="mt-2 rounded-full bg-gradient-to-r from-[#FFC801] to-[#FF9932] py-3 font-semibold text-black">

                Get Started

              </button>

            </div>

          </div>

        )}

      </div>

    </header>
  );
}
