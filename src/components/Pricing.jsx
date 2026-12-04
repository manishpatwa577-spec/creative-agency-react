const plans = [
  {
    tier: "STARTER BUILD",
    name: "Landing Page",
    desc: "High conversion design & clean code.",
    price: "₹ 45,000",
    subprice: "Single page + 3-5 days delivery",
    cta: "Choose Landing Page",
    featured: false,
    features: [
      { label: "Interactive Hero & Motion Graphics", included: true },
      { label: "Mobile Responsive UI/UX", included: true },
      { label: "SEO & Fast Loading Speed", included: true },
      { label: "Fullstack Database Backend", included: false },
    ],
  },
  {
    tier: "COMPLETE BRAND",
    name: "Business Website",
    desc: "Multi-page experience with WebGL visuals.",
    price: "₹ 85,000",
    subprice: "Up to 5 Pages + Premium Visuals (+₹25,000)",
    cta: "Start Business Website 🚀",
    featured: true,
    features: [
      { label: "Up to 5 Interactive Custom Pages", included: true },
      { label: "Cinematic Motion & 3D Cards", included: true },
      { label: "Contact Form & Lead Capture Logic", included: true },
      { label: "Dedicated Team (3 Specialists)", included: true },
    ],
  },
  {
    tier: "ENTERPRISE CODE",
    name: "SaaS & Dashboard",
    desc: "Fullstack Web App + Custom Backend Code.",
    price: "₹ 1,85,000",
    subprice: "Complex web logic & APIs",
    cta: "Build Custom Web App",
    featured: false,
    features: [
      { label: "Fullstack React/Next.js + Node Backend", included: true },
      { label: "Admin Dashboard & User Auth (₹1,45,000)", included: true },
      { label: "Cinematic WebGL Visuals (+₹55,000)", included: true },
      { label: "Database & API Integration", included: true },
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 relative">
      <div className="section-wrapper">
        <div className="text-center mb-16 flex flex-col items-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-xs font-black uppercase tracking-widest text-orange-600 border border-orange-300">
            Transparent Rates
          </span>
          <h2 className="text-4xl md:text-6xl font-black mt-4 tracking-tight text-gray-900">
            Project Pricing &amp; <br />
            <span className="text-orange-500">Investment Estimate</span>
          </h2>
          <p className="text-gray-500 text-sm mt-3 max-w-xl text-center font-medium">
            Select standard packages or custom build solutions. Simple upfront pricing with no hidden
            charges.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`pricing-card flex flex-col justify-between relative ${
                plan.featured ? "featured" : ""
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-orange-500 text-white font-black text-[10px] tracking-widest uppercase px-4 py-1 rounded-full shadow-md whitespace-nowrap">
                  🔥 MOST POPULAR
                </div>
              )}

              <div>
                <span
                  className={`text-xs font-black uppercase tracking-widest ${
                    plan.featured ? "text-orange-600" : "text-gray-400"
                  }`}
                >
                  {plan.tier}
                </span>
                <h3
                  className={`${
                    plan.featured ? "text-3xl" : "text-2xl"
                  } font-black text-gray-900 mt-2`}
                >
                  {plan.name}
                </h3>
                <p className="text-xs text-gray-500 mt-1">{plan.desc}</p>

                <div className="my-6">
                  <span
                    className={`${
                      plan.featured ? "text-5xl" : "text-4xl"
                    } font-black text-gray-900`}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={`text-xs block mt-1 ${
                      plan.featured
                        ? "text-orange-600 font-extrabold"
                        : "text-gray-500 font-bold"
                    }`}
                  >
                    {plan.subprice}
                  </span>
                </div>

                <div
                  className={`w-full h-[1px] my-4 ${
                    plan.featured ? "bg-orange-200" : "bg-gray-200/80"
                  }`}
                ></div>

                <ul className="space-y-3 text-xs font-bold text-gray-700">
                  {plan.features.map((feat) => (
                    <li
                      key={feat.label}
                      className={`flex items-center gap-2.5 ${
                        feat.included ? "" : "text-gray-400 font-normal"
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] shrink-0 ${
                          feat.included
                            ? "bg-orange-500 text-white"
                            : "bg-gray-200 text-gray-400"
                        }`}
                      >
                        {feat.included ? "✓" : "✕"}
                      </span>
                      <span>{feat.label}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className={`pricing-btn ${plan.featured ? "orange-btn-glow" : ""}`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}