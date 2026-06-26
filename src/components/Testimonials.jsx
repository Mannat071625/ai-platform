const testimonials = [
  {
    id: 1,
    name: "Sara",
    role: "Product Manager",
    company: "TechFlow",
    review:
      "Nexus AI helped us automate repetitive workflows and improved our team's productivity significantly.",
  },
  {
    id: 2,
    name: "Michael",
    role: "CTO",
    company: "InnovateX",
    review:
      "The dashboard is intuitive, fast and easy to use. We reduced manual work by more than 60%.",
  },
  {
    id: 3,
    name: "Emily",
    role: "Operations Lead",
    company: "CloudNova",
    review:
      "A beautiful platform with enterprise-grade features. Setup was simple and the workflow builder is excellent.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section py-28">
      <div className="text-center max-w-3xl mx-auto">
        <span className="glass px-5 py-2 rounded-full text-[#FFC801] uppercase text-sm tracking-widest">
          Testimonials
        </span>

        <h2 className="text-5xl font-bold mt-6">
          Loved By Modern Teams
        </h2>

        <p className="mt-6 text-[#D9E8E2] leading-8">
          Hundreds of startups and enterprises trust Nexus AI to automate
          business workflows and improve productivity.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 mt-16">
        {testimonials.map((item) => (
          <div
            key={item.id}
            className="glass rounded-[30px] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#FFC801]/40"
          >
            {/* Stars */}
            <div className="flex gap-1 text-[#FFC801] text-xl">
              ★★★★★
            </div>

            {/* Review */}
            <p className="mt-6 leading-8 text-[#D9E8E2]">
              "{item.review}"
            </p>

            {/* User */}
            <div className="mt-8 flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#FFC801] to-[#FF9932] flex items-center justify-center text-black font-bold text-lg">
                {item.name.charAt(0)}
              </div>

              <div>
                <h3 className="font-semibold text-lg">
                  {item.name}
                </h3>

                <p className="text-sm text-[#D9E8E2]">
                  {item.role}
                </p>

                <p className="text-sm text-[#FFC801]">
                  {item.company}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}