import Cube from "../assets/icons/cube-16-solid.svg";
import Trend from "../assets/icons/arrow-trending-up.svg";
import Link from "../assets/icons/link-solid.svg";
import Cog from "../assets/icons/cog-8-tooth.svg";

const features = [
  {
    title: "AI Workflow Builder",
    icon: Cube,
    description:
      "Design intelligent workflows using a drag-and-drop automation builder with zero coding required.",
    points: [
      "Visual workflow editor",
      "AI decision engine",
      "No-code automation",
    ],
  },
  {
    title: "Real-Time Analytics",
    icon: Trend,
    description:
      "Monitor every workflow with live dashboards and actionable insights.",
    points: [
      "Performance metrics",
      "Export reports",
      "AI predictions",
    ],
  },
  {
    title: "Smart Integrations",
    icon: Link,
    description:
      "Connect hundreds of popular tools using APIs and webhooks.",
    points: [
      "REST APIs",
      "Slack & Discord",
      "Webhook support",
    ],
  },
  {
    title: "Enterprise Security",
    icon: Cog,
    description:
      "Enterprise-grade security, permissions and monitoring.",
    points: [
      "Role management",
      "Cloud deployment",
      "24×7 monitoring",
    ],
  },
];

export default function FeatureGrid() {
  return (
    <section
      id="features"
      className="section py-28"
    >
      <div className="max-w-3xl mx-auto text-center">

        <div className="badge">
          FEATURES
        </div>

        <h2 className="mt-6 text-5xl font-extrabold">
          Everything Your Team Needs
        </h2>

        <p className="mt-6 text-[#D9E8E2] leading-8">
          Powerful AI tools built for startups, enterprises and developers.
          Build, automate and scale your business from one modern platform.
        </p>

      </div>

      <div className="grid lg:grid-cols-2 gap-8 mt-20">

        {features.map((feature) => (

  <div
    key={feature.title}
    className="card p-8 flex flex-col justify-between hover:border-[#FFC801]/40 transition-all duration-300"
  >

    {/* Top */}

    <div>

      <div className="flex items-start justify-between">

        <div className="flex items-center gap-5">

          <div className="h-16 w-16 rounded-2xl bg-[#FFC801]/10 flex items-center justify-center">

            <img
              src={feature.icon}
              alt={feature.title}
              className="w-8 h-8"
            />

          </div>

          <div>

            <h3 className="text-3xl font-bold">

              {feature.title}

            </h3>

            <p className="mt-3 text-[#D9E8E2] leading-7 max-w-md">

              {feature.description}

            </p>

          </div>

        </div>

        <button className="text-[#FFC801] font-semibold hover:translate-x-1 transition">

          Explore →

        </button>

      </div>

    </div>

    {/* Bottom */}

    <div className="mt-8 space-y-4">

      {feature.points.map((point) => (

        <div
          key={point}
          className="flex items-center gap-3"
        >

          <span className="h-2.5 w-2.5 rounded-full bg-[#FFC801]" />

          <span className="text-[#D9E8E2]">

            {point}

          </span>

        </div>

      ))}

    </div>

  </div>

))}

      </div>

    </section>
  );
}