import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="py-24 md:py-40 bg-pessego-suave-50 dark:bg-gray-950 text-center">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 text-gray-900 dark:text-gray-50 tracking-tight leading-snug">
          Apoio Profissional, Confidencial.
          <br className="hidden sm:inline" /> 
          <span className="text-verde-agua-600 dark:text-verde-agua-400">Seu Espaço Livre de Julgamentos.</span>
        </h1>
        <p className="text-xl md:text-2xl mb-10 text-gray-600 dark:text-gray-400 max-w-4xl mx-auto font-light">
          Encontre suporte empático e neutro para questões de relacionamento, carreira ou simplesmente para desabafar. Sua privacidade é nossa prioridade máxima.
        </p>
        <a href="#servicos">
          <Button 
            size="lg" 
            className="bg-verde-agua-500 hover:bg-verde-agua-600 text-white text-xl px-10 py-7 shadow-xl transition-transform transform hover:scale-[1.02] rounded-full"
          >
            Conheça os Pacotes
            <ArrowRight className="w-5 h-5 ml-3" />
          </Button>
        </a>
      </div>
    </section>
  );
};

export default HeroSection;