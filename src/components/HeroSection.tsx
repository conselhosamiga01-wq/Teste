import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="py-20 md:py-32 bg-pessego-suave-50 dark:bg-gray-950 text-center">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-gray-900 dark:text-gray-50 leading-tight">
          Apoio Profissional, Confidencial.
          <br className="hidden sm:inline" /> 
          Seu Espaço Livre de Julgamentos.
        </h1>
        <p className="text-lg md:text-xl mb-8 text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Encontre suporte empático e neutro para questões de relacionamento, carreira ou simplesmente para desabafar. Sua privacidade é nossa prioridade máxima.
        </p>
        <a href="#servicos">
          <Button 
            size="lg" 
            className="bg-verde-agua-500 hover:bg-verde-agua-600 text-white text-lg px-8 py-6 shadow-lg transition-transform transform hover:scale-[1.02]"
          >
            Conheça os Pacotes
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </a>
      </div>
    </section>
  );
};

export default HeroSection;