const CTA = () => {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-bbq-dark to-bbq-darker">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Main Heading */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 md:mb-8 leading-tight">
          IF THERE'S SMOKE,
          <br />
          <span className="text-bbq-orange">IT'S KBC</span>
        </h2>

        {/* Subtext */}
        <p className="text-xl md:text-2xl text-gray-300 mb-10 md:mb-12">
          Taste the difference. Feel the heat. Experience perfection.
        </p>

        {/* CTA Button */}
        <button className="bg-bbq-orange hover:bg-bbq-red text-white font-bold text-lg md:text-xl px-10 md:px-16 py-4 md:py-5 rounded-full transition-all duration-300 hover:scale-105 glow-orange hover:glow-red">
          Visit Us Today
        </button>
      </div>
    </section>
  );
};

export default CTA;