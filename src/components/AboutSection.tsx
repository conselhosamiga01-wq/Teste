import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import LegalDisclaimer from './LegalDisclaimer';

const AboutSection = () => {
  return (
    <section id="sobre" className="py-16 md:py-24 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center text-gray-900 dark:text-gray-50">
          Uma Amiga Para Te Ouvir
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto text-center">
          Cansado de respostas prontas? Diga adeus aos robôs. Eu sou a amiga real, com ética profissional, pronta para te ouvir sem julgamentos e com sigilo garantido.
        </p>

        <div className="max-w-4xl mx-auto">
          <Card className="p-8 shadow-xl border-2 border-verde-agua-100 dark:border-verde-agua-900">
            <CardContent className="p-0 space-y-6 text-lg text-gray-700 dark:text-gray-300">
              <p>
                Olá! Eu sou uma advogada recém-formada que, por natureza, desenvolveu uma ética de sigilo e confidencialidade inabalável. Embora minha formação seja em Direito, minha paixão sempre foi ouvir e dar conselhos práticos e empáticos.
              </p>
              <p>
                Sou aquela amiga que você procura quando precisa de uma visão neutra sobre relacionamentos, carreira, ou simplesmente para desabafar sobre o caos da vida. Sou boa em conselhos, pet dependente e, acima de tudo, valorizo a confiança.
              </p>
              <p>
                Aqui, você encontra um espaço seguro, onde sua identidade é 100% anônima e o que você compartilha fica entre nós.
              </p>
            </CardContent>
          </Card>
          
          {/* Nova Imagem Adicionada */}
          <div className="mt-12 mb-12">
            <img 
              src="/about-grid.png" 
              alt="Serviços de apoio, confidencialidade e ética profissional" 
              className="w-full h-auto rounded-xl shadow-2xl object-cover"
            />
          </div>

          <LegalDisclaimer />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;