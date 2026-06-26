import Search from "../assets/icons/search.svg";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-24"
    >
      {/* Background Glow */}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        <div className="absolute -top-52 -left-44 w-[520px] h-[520px] rounded-full bg-[#FFC801]/10 blur-[180px]" />

        <div className="absolute bottom-[-180px] right-[-150px] w-[520px] h-[520px] rounded-full bg-[#FF9932]/10 blur-[180px]" />

      </div>

      <div className="section relative z-10">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT SIDE */}

          <div className="max-w-xl">

            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl px-5 py-2">

              <span className="w-2 h-2 rounded-full bg-[#FFC801]" />

              <span className="text-xs tracking-[0.25em] uppercase text-[#D9E8E2]">
                AI Powered Platform
              </span>

            </div>

            <h1 className="mt-8 text-[64px] lg:text-[78px] leading-[0.95] font-extrabold">

              Build

              <br />

              Smarter

              <br />

              <span className="gradient">
                AI Products
              </span>

            </h1>

            <p className="mt-8 text-[19px] leading-9 text-[#D9E8E2]">

              Build intelligent applications, automate repetitive
              workflows and scale your business using enterprise-grade AI
              from one beautifully crafted platform.

            </p>

            <div className="mt-10 flex gap-5 flex-wrap">

              <button className="rounded-full bg-[#FFC801] px-10 py-4 text-black font-semibold transition hover:scale-105">

                Get Started

              </button>

              <button className="rounded-full border border-white/15 bg-white/5 px-10 py-4 transition hover:bg-white/10">

                Watch Demo

              </button>

            </div>

            <div className="grid grid-cols-3 gap-8 mt-14">

              <div>

                <h2 className="text-4xl font-bold text-[#FFC801]">

                  120+

                </h2>

                <p className="mt-2 text-[#D9E8E2]">

                  Companies

                </p>

              </div>

              <div>

                <h2 className="text-4xl font-bold text-[#FFC801]">

                  8M+

                </h2>

                <p className="mt-2 text-[#D9E8E2]">

                  AI Tasks

                </p>

              </div>

              <div>

                <h2 className="text-4xl font-bold text-[#FFC801]">

                  99.9%

                </h2>

                <p className="mt-2 text-[#D9E8E2]">

                  Uptime

                </p>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="flex justify-center">

            <div className="glass rounded-[32px] w-full max-w-[620px] p-7">

              {/* Header */}

              <div className="flex justify-between items-center">

                <div>

                  <h3 className="text-3xl font-bold">

                    AI Workspace

                  </h3>

                  <p className="text-[#D9E8E2] mt-2">

                    Live automation dashboard

                  </p>

                </div>

                <div className="flex gap-2">

                  <span className="w-3 h-3 rounded-full bg-red-400" />

                  <span className="w-3 h-3 rounded-full bg-yellow-400" />

                  <span className="w-3 h-3 rounded-full bg-green-400" />

                </div>

              </div>

              {/* Search */}

              <div className="mt-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">

                <img
                  src={Search}
                  alt=""
                  className="w-5 h-5 opacity-70"
                />

                <input
                  placeholder="Search workflow..."
                  className="w-full bg-transparent outline-none placeholder:text-[#D9E8E2]/50"
                />

              </div>
                            {/* KPI Cards */}

              <div className="grid grid-cols-2 gap-5 mt-7">

                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">

                  <p className="text-xs uppercase tracking-[0.2em] text-[#D9E8E2]">

                    Active Workflows

                  </p>

                  <div className="flex items-end justify-between mt-4">

                    <h2 className="text-5xl font-bold">

                      128

                    </h2>

                    <span className="text-green-400 font-semibold">

                      +12%

                    </span>

                  </div>

                  <div className="mt-6 h-2 rounded-full bg-white/10 overflow-hidden">

                    <div className="h-full w-[82%] rounded-full bg-[#FFC801]" />

                  </div>

                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">

                  <p className="text-xs uppercase tracking-[0.2em] text-[#D9E8E2]">

                    Success Rate

                  </p>

                  <h2 className="mt-4 text-5xl font-bold">

                    98%

                  </h2>

                  <p className="mt-6 text-green-400 font-medium">

                    ▲ Stable Performance

                  </p>

                </div>

              </div>

              {/* Analytics */}

              <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-[#D9E8E2]">

                      Workflow Activity

                    </p>

                    <h3 className="text-3xl font-bold mt-2">

                      4,218

                    </h3>

                  </div>

                  <span className="rounded-full bg-green-500/20 px-4 py-2 text-xs text-green-300">

                    LIVE

                  </span>

                </div>

                {/* Chart */}

                <div className="mt-8 flex items-end justify-between gap-3 h-40">

                  {[28, 55, 42, 76, 48, 84, 67].map((value, index) => (
  <div
    key={index}
    className="flex-1 rounded-t-2xl bg-gradient-to-t from-[#FFC801] to-[#FF9932]"
    style={{ height: `${value}%` }}
  ></div>
))}

                </div>

              </div>

              {/* Recent Activity */}

              <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6">

                <div className="flex justify-between items-center">

                  <h3 className="text-2xl font-bold">

                    Recent Activity

                  </h3>

                  <span className="text-[#FFC801] text-sm">

                    Today

                  </span>

                </div>

                <div className="mt-6 space-y-5">

                  <div className="flex justify-between items-center">

                    <span>Customer Support AI</span>

                    <span className="text-green-400">

                      Completed

                    </span>

                  </div>

                  <div className="flex justify-between items-center">

                    <span>Invoice Processing</span>

                    <span className="text-yellow-400">

                      Running

                    </span>

                  </div>

                  <div className="flex justify-between items-center">

                    <span>Sales Forecast</span>

                    <span className="text-blue-400">

                      Scheduled

                    </span>

                  </div>

                </div>

              </div>

                          </div>

          </div>

        </div>

      </div>

    </section>
  );
}