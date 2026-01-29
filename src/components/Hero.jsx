import { useState, useEffect } from 'react';

const Hero = () => {
  const videos = [
    '/videos/bbq1.mp4',
    '/videos/bbq2.mp4',
    '/videos/bbq3.mp4',
    '/videos/bbq4.mp4',
    '/videos/bbq5.mp4',
    '/videos/bbq6.mp4',
    '/videos/bbq7.mp4',
  ];

  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentVideoIndex((prevIndex) => (prevIndex + 1) % videos.length);
        setIsTransitioning(false);
      }, 500);
    }, 8000); // Change video every 8 seconds

    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Video Background with Crossfade */}
      {videos.map((video, index) => (
        <video
          key={index}
          src={video}
          autoPlay
          loop
          muted
          playsInline
          className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ${
            index === currentVideoIndex && !isTransitioning
              ? 'opacity-100'
              : 'opacity-0'
          }`}
        />
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold text-white text-shadow mb-4 md:mb-6 tracking-wider">
          KBC
        </h1>
        <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display text-bbq-orange text-shadow mb-4 md:mb-6">
          ONLY REAL BBQ
        </p>
        <p className="text-lg sm:text-xl md:text-2xl text-gray-200 text-shadow mb-8 md:mb-12 font-light">
          Full • Half • Quarter BBQ Chicken
        </p>
        <button
          onClick={scrollToMenu}
          className="bg-bbq-orange hover:bg-bbq-red text-white font-bold text-lg md:text-xl px-8 md:px-12 py-3 md:py-4 rounded-full transition-all duration-300 hover:scale-105 glow-orange hover:glow-red"
        >
          View Menu
        </button>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;