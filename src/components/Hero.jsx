export default function Hero() {
  return (
    <section
      id="home"
      className="flex items-center relative w-screen h-screen overflow-hidden"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-cover"
      >
        <source
          src="https://cdn.dribbble.com/userupload/48260379/file/60dccbfeae1fdc45a688a2a0a0fb7e36.mp4"
          type="video/mp4"
        />
      </video>

      <div className="absolute z-10 left-6 sm:left-12 md:left-16 max-w-lg text-left pointer-events-none">
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none uppercase select-none space-y-1">
          <span className="block text-white drop-shadow-md">THINK.</span>
          <span className="block bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 bg-clip-text text-transparent">
            CREATE.
          </span>
          <span className="block outline-text">DOMINATE.</span>
        </h1>

        <div className="mt-6 inline-block pointer-events-auto">
          <div className="px-5 py-2.5 rounded-xl bg-black/40 backdrop-blur-xl border border-white/20 shadow-xl flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
            <p className="text-xs sm:text-sm font-bold text-white tracking-wide">
              We craft websites that{" "}
              <span className="inline-block bg-gradient-to-r from-amber-400 to-orange-500 text-black px-2 py-0.5 rounded-md font-extrabold">
                people remember.
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 pointer-events-none opacity-80">
        <span className="text-[9px] font-black uppercase tracking-widest text-white bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
          Scroll Down
        </span>
        <div className="w-4 h-7 border-2 border-white/80 rounded-full flex justify-center p-1 shadow-md">
          <div className="w-1 h-1.5 bg-white rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>
  );
}