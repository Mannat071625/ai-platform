import Search from "../assets/icons/search.svg";

export default function HeroDashboard() {
  return (
    <div className="relative flex justify-center">

      <div className="card w-full max-w-[560px] rounded-[28px] p-7 shadow-2xl">

        {/* Header */}

        <div className="flex items-center justify-between">

          <div>

            <h3 className="text-xl font-semibold">

              AI Workspace

            </h3>

            <p className="mt-1 text-sm text-[#D9E8E2]">

              Live Dashboard

            </p>

          </div>

          <div className="flex gap-2">

            <span className="h-3 w-3 rounded-full bg-red-400"></span>

            <span className="h-3 w-3 rounded-full bg-yellow-400"></span>

            <span className="h-3 w-3 rounded-full bg-green-400"></span>

          </div>

        </div>

        {/* Search */}

        <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">

          <img
            src={Search}
            alt="Search"
            className="w-5 h-5 opacity-70"
          />

          <input
            placeholder="Search workflow..."
            className="w-full bg-transparent outline-none placeholder:text-[#D9E8E2]/60"
          />

        </div>

        {/* KPI */}

        <div className="mt-6 grid grid-cols-2 gap-5">

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">

            <p className="text-xs uppercase tracking-widest text-[#D9E8E2]">

              Active Workflows

            </p>

            <div className="mt-4 flex items-end justify-between">

              <h2 className="text-4xl font-bold">

                128

              </h2>

              <span className="text-sm text-green-400">

                +12%

              </span>

            </div>

            <div className="mt-5 h-2 rounded-full bg-white/10">

              <div className="h-full w-[82%] rounded-full bg-[#FFC801]" />

            </div>

          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">

            <p className="text-xs uppercase tracking-widest text-[#D9E8E2]">

              Success Rate

            </p>

            <h2 className="mt-4 text-4xl font-bold">

              98%

            </h2>

            <p className="mt-5 text-sm text-green-400">

              Stable Performance

            </p>

          </div>

        </div>

        {/* Graph */}

        <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-[#D9E8E2]">

                Workflow Activity

              </p>

              <h3 className="mt-2 text-2xl font-bold">

                4,218

              </h3>

            </div>

            <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs text-green-300">

              LIVE

            </span>

          </div>

          <div className="mt-7 flex h-20 items-end gap-2">

            {[35,70,52,92,64,100,82].map((v, i) => (

              <div
                key={i}
                className="flex-1 rounded-t-xl bg-gradient-to-t from-[#FFC801] to-[#FF9932]"
                style={{ height: `${v}%` }}
              />

            ))}

          </div>

        </div>

        {/* Activity */}

        <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">

          <div className="flex items-center justify-between">

            <h3 className="font-semibold">

              Recent Activity

            </h3>

            <span className="text-xs text-[#FFC801]">

              Today

            </span>

          </div>

          <div className="mt-5 space-y-4">

            <div className="flex items-center justify-between border-b border-white/10 pb-3">

              <span>Customer Support AI</span>

              <span className="text-green-400 text-sm">

                Completed

              </span>

            </div>

            <div className="flex items-center justify-between border-b border-white/10 pb-3">

              <span>Invoice Processing</span>

              <span className="text-yellow-400 text-sm">

                Running

              </span>

            </div>

            <div className="flex items-center justify-between">

              <span>Sales Forecast</span>

              <span className="text-blue-400 text-sm">

                Scheduled

              </span>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}