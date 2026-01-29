import { FaFire, FaDrumstickBite, FaSmoking } from 'react-icons/fa';

const WhyKBC = () => {
  const reasons = [
    {
      id: 1,
      icon: <FaFire className="text-5xl md:text-6xl" />,
      title: 'Only BBQ',
      description: 'We specialize in one thing and do it perfectly',
    },
    {
      id: 2,
      icon: <FaDrumstickBite className="text-5xl md:text-6xl" />,
      title: 'Fresh from the Grill',
      description: 'Cooked to order, served hot every time',
    },
    {
      id: 3,
      icon: <FaSmoking className="text-5xl md:text-6xl" />,
      title: 'Smoky & Juicy',
      description: 'Authentic flavors that keep you coming back',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-bbq-darker">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-4">
            WHY KBC?
          </h2>
          <div className="w-24 h-1 bg-bbq-orange mx-auto" />
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {reasons.map((reason) => (
            <div
              key={reason.id}
              className="text-center group hover:transform hover:scale-105 transition-all duration-300"
            >
              {/* Icon */}
              <div className="flex justify-center mb-6 text-bbq-orange group-hover:text-bbq-red transition-colors duration-300">
                {reason.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
                {reason.title}
              </h3>

              {/* Description */}
              <p className="text-gray-300 text-lg leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyKBC;