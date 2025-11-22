import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="py-16 md:py-24 bg-pessego-suave-50 dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Coluna de Texto e CTA */}
          <div className="lg:w-1/2 text-center lg:text-left">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-gray-900 dark:text-gray-50 tracking-tight leading-snug">
              Seu Canal de Desabafo Sincero e Conselhos em Sigilo
              <br className="hidden sm:inline" /> 
              <span className="text-verde-agua-600 dark:text-verde-agua-400">Um Espaço 100% Anônimo.</span>
            </h1>
            <p className="text-lg md:text-xl mb-10 text-gray-600 dark:text-gray-400 max-w-xl lg:max-w-none mx-auto font-light">
              Um espaço 100% anônimo para compartilhar, planejar e receber apoio com a ética profissional de uma advogada.
            </p>
            <a href="#servicos">
              <Button 
                size="lg" 
                className="bg-verde-agua-500 hover:bg-verde-agua-600 text-white text-lg px-8 py-6 shadow-xl transition-transform transform hover:scale-[1.02] rounded-full"
              >
                Ver Pacotes e Regras
                <ArrowRight className="w-5 h-5 ml-3" />
              </Button>
            </a>
          </div>

          {/* Coluna da Imagem */}
          <div className="lg:w-1/2 flex justify-center lg:justify-end mt-8 lg:mt-0">
            <img 
              src="/hero-image.png" 
              alt="Cliente recebendo conselhos em um tablet, em um ambiente aconchegante." 
              className="w-full max-w-md h-auto rounded-xl shadow-2xl object-cover border-4 border-white dark:border-gray-800"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;