const capabilities = [
  {
    title: "Website & 3D Designer",
    subtitle: "Interactive WebGL & Motion",
    badge: "3D Designing",
    accent: "text-amber-600",
    description:
      "Creates high-end glassmorphism elements, 3D geometric motion objects, and smooth scroll interactive interfaces.",
    video: "https://cdn.dribbble.com/userupload/48178817/file/large-c02995a999961a8751b8d7fc51348093.mp4",
    tags: ["Three.js", "Blender"],
  },
  {
    title: "UI/UX Designer",
    subtitle: "User Experience Systems",
    badge: "UI / UX Concept",
    accent: "text-purple-600",
    description:
      "Focuses on high-converting product layouts, design systems, glass cards, and modern micro-interactions.",
    video: "https://cdn.dribbble.com/userupload/48260379/file/60dccbfeae1fdc45a688a2a0a0fb7e36.mp4",
    tags: ["Figma", "Prototyping"],
  },
  {
    title: "Graphic Designer",
    subtitle: "Brand Identity",
    badge: "Visual Assets",
    accent: "text-pink-600",
    description:
      "Designs unique brand guidelines, vector artwork, logos, and custom visual identities.",
    video: "https://cdn.dribbble.com/userupload/46830864/file/large-de224eef1055493515b9a746b75b0f69.mp4",
    tags: ["Illustrator", "Photoshop"],
  },
  {
    title: "Full Stack Developer",
    subtitle: "Engineering & Web Logic",
    badge: "Development",
    accent: "text-blue-600",
    description:
      "Bridges smooth frontend 3D animations with scalable backend databases and fast APIs.",
    video: "https://cdn.dribbble.com/userupload/3592079/file/original-b32d48a68f3391820ce3226da326d51d.mp4",
    tags: ["React / Next.js", "Node.js"],
  },
];

export default function Profile() {
  return (
    <section id="profile" className="min-h-screen py-24 relative flex flex-col justify-center">
      <div className="section-wrapper">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/75 text-xs font-black uppercase tracking-widest text-purple-600 border border-purple-300">
            Core Capabilities
          </span>
          <h2 className="text-4xl md:text-6xl font-black mt-4 tracking-tight text-gray-900">
            3D &amp; Designing Excellence <br />
            <span className="text-purple-600">Showcased In Motion.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {capabilities.map((item) => (
            <div key={item.title} className="glass-card flex flex-col md:flex-row gap-6 items-center">
              <div className="w-full md:w-1/2 h-52 rounded-2xl overflow-hidden relative shadow-lg bg-gray-900 shrink-0">
                <video autoPlay loop muted playsInline className="w-full h-full object-cover">
                  <source src={item.video} type="video/mp4" />
                </video>
                <span className="absolute top-3 left-3 bg-black/65 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full">
                  {item.badge}
                </span>
              </div>

              <div className="w-full md:w-1/2 space-y-2.5">
                <h3 className="text-2xl font-black text-gray-900">{item.title}</h3>
                <p className={`text-xs font-bold uppercase tracking-wider ${item.accent}`}>
                  {item.subtitle}
                </p>
                <p className="text-gray-600 text-xs leading-relaxed">{item.description}</p>
                <div className="pt-2 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-white/95 text-gray-800 text-[10px] font-bold px-2.5 py-1 rounded-md border border-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}