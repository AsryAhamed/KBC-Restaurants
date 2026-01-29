const VideoShowcase = () => {
  const videos = ['/videos/vdo1.mp4', '/videos/vdo2.mp4'];

  return (
    <section className="py-16 md:py-24 bg-bbq-darker">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-4">
            EXPERIENCE KBC
          </h2>
          <div className="w-24 h-1 bg-bbq-orange mx-auto" />
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {videos.map((video, index) => (
            <div
              key={index}
              className="relative rounded-lg overflow-hidden shadow-2xl hover:shadow-bbq-orange/50 transition-all duration-500"
            >
              <video
                src={video}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover aspect-video"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoShowcase;