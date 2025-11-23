import * as React from "react";
import { Card, CardContent } from '@/components/ui/card';
import { Quote } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface Testimonial {
  quote: string;
  author: string;
}

const allTestimonials: Testimonial[] = [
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
  {
    quote: "A resposta por carta me deu tempo para refletir profundamente sobre o conselho. Foi um investimento na minha paz mental.",
    author: "Felipe R.",
  },
  {
    quote: "A ética profissional da Conselheira é notável. Senti que estava em um ambiente seguro, mesmo sendo online e anônimo.",
    author: "Camila L.",
  },
  {
    quote: "Finalmente encontrei um lugar onde posso ser totalmente honesta sem medo de ser julgada. O apoio foi prático e direto ao ponto.",
    author: "Ricardo B.",
  },
  {
    quote: "O agendamento em tempo real do Plano Premium é excelente. Consegui encaixar a sessão perfeitamente na minha agenda apertada.",
    author: "Patrícia G.",
  },
  {
    quote: "Em momentos de ansiedade, o chat rápido foi um salva-vidas. A Conselheira me ajudou a reorganizar meus pensamentos.",
    author: "Daniela V.",
  },
  {
    quote: "Melhor do que terapia, pois é mais acessível e focado em soluções imediatas. A perspectiva neutra fez toda a diferença.",
    author: "Gustavo N.",
  },
  {
    quote: "Eu estava cética sobre o anonimato, mas funcionou perfeitamente. Pude falar sobre assuntos delicados sem preocupações.",
    author: "Sofia C.",
  },
];

const TestimonialsCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(false);

  const scrollPrev = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = React.useCallback((emblaApi: any) => {
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, []);

  React.useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    emblaApi.on("reInit", onSelect);
    emblaApi.on("select", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex touch-pan-y ml-[-1rem]">
          {allTestimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="flex-none min-w-0 w-full sm:w-1/2 lg:w-1/3 pl-4"
            >
              <Card 
                className="p-6 h-full flex flex-col justify-between bg-pessego-suave-50 dark:bg-gray-800 border-l-4 border-pessego-suave-500 shadow-lg transition-shadow hover:shadow-xl"
              >
                <CardContent className="p-0">
                  <Quote className="w-8 h-8 text-pessego-suave-500 mb-4" />
                  <p className="text-gray-700 dark:text-gray-300 italic mb-4 text-lg line-clamp-6">
                    "{testimonial.quote}"
                  </p>
                </CardContent>
                <p className="font-semibold text-verde-agua-600 dark:text-verde-agua-400 mt-4">
                  — {testimonial.author}
                </p>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="absolute top-1/2 transform -translate-y-1/2 w-full flex justify-between px-4 pointer-events-none">
        <Button
          variant="outline"
          size="icon"
          onClick={scrollPrev}
          disabled={!canScrollPrev}
          className={cn(
            "rounded-full pointer-events-auto bg-white dark:bg-gray-900 border-pessego-suave-300 dark:border-pessego-suave-700 shadow-md",
            !canScrollPrev && "opacity-50 cursor-not-allowed"
          )}
        >
          <ArrowLeft className="h-4 w-4 text-pessego-suave-600 dark:text-pessego-suave-400" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={scrollNext}
          disabled={!canScrollNext}
          className={cn(
            "rounded-full pointer-events-auto bg-white dark:bg-gray-900 border-pessego-suave-300 dark:border-pessego-suave-700 shadow-md",
            !canScrollNext && "opacity-50 cursor-not-allowed"
          )}
        >
          <ArrowRight className="h-4 w-4 text-pessego-suave-600 dark:text-pessego-suave-400" />
        </Button>
      </div>
    </div>
  );
};

export default TestimonialsCarousel;