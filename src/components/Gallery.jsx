const Gallery = () => {
  const images = [
    '/images/bbq1.jpg',
    '/images/bbq2.jpg',
    '/images/bbq3.jpg',
    '/images/bbq4.jpg',
  ];

  return (
    <section id="gallery" className="py-16 md:py-24 bg-bbq-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-4">
            GALLERY
          </h2>
          <div className="w-24 h-1 bg-bbq-orange mx-auto" />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-lg aspect-video smoke-overlay cursor-pointer"
            >
              <img
                src={image}
                alt={`BBQ Gallery ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;