export default function About() {
  return (
    <section id="about" className="min-h-screen py-24 relative flex flex-col justify-center">
      <div className="section-wrapper">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/75 text-xs font-black uppercase tracking-widest text-amber-600 border border-amber-300">
            Craft &amp; Aesthetics
          </span>
          <h2 className="text-4xl md:text-6xl font-black mt-4 tracking-tight text-gray-900">
            Where Motion, UI/UX &amp; <br />
            <span className="text-amber-500">Video Editing Collide.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 glass-card flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="bg-amber-500/10 text-amber-600 border border-amber-400/30 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                  🎬 Video Editing &amp; Motion Graphics
                </span>
                <span className="text-xs font-bold text-gray-400">01 / CREATIVE</span>
              </div>

              <div className="w-full h-64 md:h-80 rounded-2xl overflow-hidden my-4 relative shadow-md group">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                >
                  <source
                    src="https://cdn.dribbble.com/userupload/3592079/file/original-b32d48a68f3391820ce3226da326d51d.mp4"
                    type="video/mp4"
                  />
                </video>
                <div className="absolute bottom-3 left-3 bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-lg text-white text-xs font-bold">
                  ⚡ 4K Motion Reel Render
                </div>
              </div>

              <h3 className="text-2xl font-black mt-4 text-gray-900">
                High-End Visual Editing &amp; VFX
              </h3>
              <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                We craft commercial edits, cinematic motion reels, kinetic typography, and clean
                sound design—delivering smooth, high-retention visuals frame by frame.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-gray-200/80">
              <span className="bg-white/95 text-gray-800 border border-gray-200 text-[11px] font-bold px-3 py-1 rounded-full">
                Premiere Pro
              </span>
              <span className="bg-white/95 text-gray-800 border border-gray-200 text-[11px] font-bold px-3 py-1 rounded-full">
                After Effects
              </span>
              <span className="bg-white/95 text-gray-800 border border-gray-200 text-[11px] font-bold px-3 py-1 rounded-full">
                DaVinci Resolve
              </span>
              <span className="bg-white/95 text-gray-800 border border-gray-200 text-[11px] font-bold px-3 py-1 rounded-full">
                3D Compositing
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            <div className="glass-card flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="bg-purple-500/10 text-purple-600 border border-purple-400/30 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                    🎨 UI / UX Architecture
                  </span>
                  <span className="text-xs font-bold text-gray-400">02</span>
                </div>

                <div className="w-full h-36 rounded-xl overflow-hidden my-3 relative border border-white/60 shadow-sm">
                  <img
                    src="https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=80"
                    alt="UI UX Design"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent flex items-end p-3">
                    <span className="text-white text-xs font-bold">
                      Figma Glassmorphism Systems
                    </span>
                  </div>
                </div>

                <h4 className="text-xl font-extrabold text-gray-900">Pixel Perfect Interfaces</h4>
                <p className="text-gray-600 text-xs mt-1 leading-relaxed">
                  Clean interactive web apps, wireframes, micro-interactions, and user journey
                  design systems.
                </p>
              </div>
            </div>

            <div className="glass-card flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="bg-blue-500/10 text-blue-600 border border-blue-400/30 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                    💎 Graphic &amp; Brand Assets
                  </span>
                  <span className="text-xs font-bold text-gray-400">03</span>
                </div>

                <div className="w-full h-36 rounded-xl overflow-hidden my-3 relative border border-white/60 shadow-sm">
                  <img
                    src="https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80"
                    alt="Graphic Design"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-white/85 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-black text-gray-800">
                    Vector &amp; 3D Brand Icons
                  </div>
                </div>

                <h4 className="text-xl font-extrabold text-gray-900">Brand Identity &amp; Visuals</h4>
                <p className="text-gray-600 text-xs mt-1 leading-relaxed">
                  Logos, 3D illustrations, typography guidelines, and complete brand identity
                  packages.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}