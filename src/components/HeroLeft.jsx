export default function HeroLeft() {
  return (
    <div className="max-w-xl">

      {/* Badge */}

      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md px-5 py-2">

        <span className="h-2 w-2 rounded-full bg-[#FFC801]" />

        <span className="text-sm tracking-widest text-[#D9E8E2] uppercase">

          AI Powered Platform

        </span>

      </div>

      {/* Heading */}

      <h1 className="mt-8 text-5xl lg:text-7xl font-extrabold leading-[1.05] tracking-[-2px]">

        Build

        <br />

        Smarter

        <br />

        <span className="gradient">

          AI Products

        </span>

      </h1>

      {/* Description */}

      <p className="mt-8 text-lg leading-8 text-[#D9E8E2] max-w-lg">

        Build intelligent applications, automate workflows and
        scale your business using enterprise-grade AI from one
        beautiful platform.

      </p>

      {/* CTA */}

      <div className="mt-10 flex flex-wrap gap-4">

        <button className="primary-btn">

          Get Started

        </button>

        <button className="secondary-btn">

          Watch Demo

        </button>

      </div>

      {/* Stats */}

      <div className="mt-14 grid grid-cols-3 gap-8">

        <div>

          <h2 className="text-3xl font-bold text-[#FFC801]">

            120+

          </h2>

          <p className="mt-2 text-sm text-[#D9E8E2]">

            Companies

          </p>

        </div>

        <div>

          <h2 className="text-3xl font-bold text-[#FFC801]">

            8M+

          </h2>

          <p className="mt-2 text-sm text-[#D9E8E2]">

            AI Tasks

          </p>

        </div>

        <div>

          <h2 className="text-3xl font-bold text-[#FFC801]">

            99.9%

          </h2>

          <p className="mt-2 text-sm text-[#D9E8E2]">

            Uptime

          </p>

        </div>

      </div>

    </div>
  );
}