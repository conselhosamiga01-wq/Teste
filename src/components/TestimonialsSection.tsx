import { Card, CardContent } from '@/components/ui/card';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Eu estava passando por um momento muito difícil no trabalho e a mentoria me deu a clareza que eu precisava para tomar uma decisão. O anonimato me deixou muito mais à vontade.",
    author: "Ana P.",
  },
  {
    quote: "O formato de chat é perfeito para a minha rotina. Recebi um apoio incrível e sem julgamentos sobre meu relacionamento. Recomendo demais!",
    author: "João M.",
  },
  {
    quote: "Contratei o pacote mensal e senti uma evolução enorme. É como ter uma amiga super inteligente e neutra para desabafar e planejar os próximos passos.",
    author: "Marina S.",
  },
];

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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="p-6 bg-pessego-suave-50 dark:bg-gray-800 border-l-4 border-pessego-suave-500 shadow-lg transition-shadow hover:shadow-xl"
            >
              <CardContent className="p-0">
                <Quote className="w-8 h-8 text-pessego-suave-500 mb-4" />
                <p className="text-gray-700 dark:text-gray-300 italic mb-4 text-lg">
                  "{testimonial.quote}"
                </p>
                <p className="font-semibold text-verde-agua-600 dark:text-verde-agua-400">
                  — {testimonial.author}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;