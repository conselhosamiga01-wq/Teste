import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const packages = [
  {
    name: "Bate-Papo Único",
    price: "R$ 9,99", // Preço atualizado
    duration: "Sessão de 60 minutos",
    features: [
      "Foco em uma questão específica",
      "Suporte imediato",
      "Confidencialidade total",
    ],
    highlight: false,
    cta: "Contratar Agora",
    href: "#",
  },
  {
    name: "Pacote Mensal",
    price: "R$ 299",
    duration: "4 Sessões de 60 minutos",
    features: [
      "Acompanhamento contínuo",
      "Prioridade no agendamento",
      "Suporte via texto (limitado)",
      "Economia de 15%",
    ],
    highlight: true,
    cta: "Contratar Agora",
    href: "#",
  },
  {
    name: "Acompanhamento Premium",
    price: "R$ 699",
    duration: "8 Sessões + Suporte Ilimitado",
    features: [
      "Suporte 24/7 via chat",
      "Sessões de 90 minutos",
      "Plano de ação personalizado",
      "Acesso a workshops exclusivos",
    ],
    highlight: false,
    cta: "Agendar Sessão",
    href: "#agendamento", // Link para a seção de agendamento
  },
];

const PackagesSection = () => {
  return (
    <section id="servicos" className="py-16 md:py-24 bg-pessego-suave-50 dark:bg-gray-950">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-gray-50">
          Escolha o Apoio Ideal para Você
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-12">
          Flexibilidade e confidencialidade em todos os nossos planos.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <Card 
              key={index} 
              className={`flex flex-col justify-between p-8 transition-all duration-300 ${
                pkg.highlight 
                  ? 'border-4 border-verde-agua-500 shadow-2xl scale-[1.05] bg-white dark:bg-gray-800' 
                  : 'border-2 border-gray-200 dark:border-gray-700 hover:shadow-lg'
              }`}
            >
              <CardHeader className="p-0 mb-6">
                {pkg.highlight && (
                  <Badge className="mb-4 w-fit mx-auto bg-pessego-suave-500 hover:bg-pessego-suave-600 text-white text-sm px-4 py-1 flex items-center rounded-full">
                    <Star className="w-4 h-4 mr-1 fill-white" />
                    Mais Vendido
                  </Badge>
                )}
                <CardTitle className="text-3xl font-extrabold text-verde-agua-700 dark:text-verde-agua-300">
                  {pkg.name}
                </CardTitle>
                <CardDescription className="text-5xl font-extrabold mt-4 text-gray-900 dark:text-gray-50">
                  {pkg.price}
                </CardDescription>
                <p className="text-md text-gray-500 dark:text-gray-400 mt-1">{pkg.duration}</p>
              </CardHeader>
              
              <CardContent className="p-0 flex-grow">
                <ul className="space-y-4 text-left mt-4">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start text-gray-700 dark:text-gray-300">
                      <Check className="w-5 h-5 text-verde-agua-500 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-base">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="p-0 mt-10">
                <a href={pkg.href} className="w-full">
                  <Button 
                    className={`w-full text-lg py-6 rounded-lg ${
                      pkg.highlight 
                        ? 'bg-verde-agua-500 hover:bg-verde-agua-600 text-white shadow-md' 
                        : 'bg-pessego-suave-500 hover:bg-pessego-suave-600 text-white'
                    }`}
                  >
                    {pkg.cta}
                  </Button>
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;