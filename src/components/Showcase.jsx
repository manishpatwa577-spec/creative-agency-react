export default function Showcase() {
  return (
    <section
      id="feature-showcase"
      className="relative w-full h-screen overflow-hidden my-12 rounded-3xl showcase-container cursor-pointer"
    >
      <video autoPlay loop muted playsInline className="w-full h-full object-cover showcase-video">
        <source
          src="https://cdn.dribbble.com/userupload/48077219/file/058cfac0553da34c8750700775ff7101.mp4"
          type="video/mp4"
        />
      </video>
    </section>
  );
}