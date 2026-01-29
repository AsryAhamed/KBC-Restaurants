const Menu = () => {
  const menuItems = [
    {
      id: 1,
      name: 'Full BBQ Chicken',
      image: '/images/full-bbq.jpg',
      tagline: 'Feed the Whole Crew',
    },
    {
      id: 2,
      name: 'Half BBQ Chicken',
      image: '/images/half-bbq.jpg',
      tagline: 'Perfect for Sharing',
    },
    {
      id: 3,
      name: 'Quarter BBQ Chicken',
      image: '/images/qtr-bbq.jpg',
      tagline: 'Just for You',
    },
  ];

  return (
    <section id="menu" className="py-16 md:py-24 bg-bbq-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-4">
            OUR MENU
          </h2>
          <div className="w-24 h-1 bg-bbq-orange mx-auto" />
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="group relative bg-bbq-charcoal rounded-lg overflow-hidden cursor-pointer smoke-overlay transition-transform duration-500 hover:scale-105"
            >
              {/* Image */}
              <div className="relative h-64 md:h-80 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-2 text-shadow">
                  {item.name}
                </h3>
                <p className="text-bbq-orange font-semibold text-lg text-shadow">
                  {item.tagline}
                </p>
              </div>

              {/* Glow Effect on Hover */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-bbq-orange transition-all duration-500 rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;