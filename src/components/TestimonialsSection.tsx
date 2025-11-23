import TestimonialsCarousel from './TestimonialsCarousel';

const TestimonialsSection = () => {
  return (
    <section className="py-16 md:py-24 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-gray-50">
          O que dizem sobre o apoio
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto">
          Depoimentos reais de pessoas que encontraram suporte e clareza.
        </p>

        <div className="max-w-6xl mx-auto">
          <TestimonialsCarousel />
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;