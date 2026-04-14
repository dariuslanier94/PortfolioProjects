const images = [
  "/nail1.png",
  "/nail2.png",
  "/nail3.png",
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-12">
      <h2 className="text-2xl font-bold text-center mb-6">Gallery</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 px-6">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            className="w-full h-40 object-cover rounded-xl"
          />
        ))}
      </div>
    </section>
  );
}