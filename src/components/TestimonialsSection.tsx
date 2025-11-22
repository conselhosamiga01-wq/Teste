import { Card, CardContent } from '@/components/ui/card';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "O suporte que recebi aqui foi um divisor de águas. Pude falar abertamente sobre meus problemas de relacionamento sem medo de ser julgada. Recomendo demais!",
    author: "Ana P.",
  },
  {
    quote: "Eu estava perdido na carreira e a sessão de 60 minutos me deu a clareza que eu precisava. Profissionalismo e empatia em cada palavra.",
    author: "João M.",
  },
  {
    quote: "A confidencialidade é real. É um alívio saber que posso desabafar e receber conselhos práticos em um ambiente seguro.",
    author: "Marina S.",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-16 md:py-24 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-gray-50">
          O que dizem sobre o Apoio
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto">
          Histórias reais de quem encontrou suporte e clareza.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <Card key={index} className="p-6 text-left border-l-4 border-pessego-suave-500 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-0">
                <Quote className="w-8 h-8 text-pessego-suave-400 mb-4" />
                <p className="text-gray-700 dark:text-gray-300 italic mb-4 text-lg">
                  "{t.quote}"
                </p>
                <p className="font-semibold text-verde-agua-600 dark:text-verde-agua-400">
                  — {t.author}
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