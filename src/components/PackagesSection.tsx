import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Clock, DollarSign, Mail, MessageSquare, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const packages = [
  {
    name: "Plano Básico",
    price: "R$ 10,00",
    duration: "Sessão Única",
    features: [
      "10 Perguntas & Respostas (P&R)",
      "30 minutos de Chat em Tempo Real",
      "Foco em uma questão específica",
      "Confidencialidade total",
    ],
    highlight: false,
    cta: "Contratar Agora",
    href: "#",
  },
  {
    name: "Plano PREMIUM",
    price: "R$ 24,99",
    duration: "Acompanhamento Curto",
    features: [
      "40 Perguntas & Respostas (P&R)",
      "1 hora de Chat em Tempo Real",
      "Agenda em Tempo Real (Agendamento)",
      "Extensão: +5 P&R e +20 min por R$ 5,00",
    ],
    highlight: true,
    cta: "Agendar Sessão",
    href: "#agendamento",
  },
  {
    name: "Plano ULTRA (Carta)",
    price: "R$ 49,99",
    duration: "Formato Escrito",
    features: [
      "Formato Carta (P&R longas)",
      "10 Respostas detalhadas",
      "Resposta garantida em até 12 horas",
      "Extensão: +10 Cartas por R$ 20,00",
    ],
    highlight: false,
    cta: "Contratar Agora",
    href: "#",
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
                    Mais Flexível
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

        {/* Regras de Funcionamento e Transparência */}
        <div className="mt-16 max-w-4xl mx-auto text-left space-y-8">
          <Card className="p-6 bg-verde-agua-50 dark:bg-gray-800 border-2 border-verde-agua-300">
            <CardTitle className="text-2xl font-bold text-verde-agua-700 dark:text-verde-agua-300 mb-4 flex items-center">
              <Clock className="w-6 h-6 mr-2" />
              Horários e Regras de Atendimento
            </CardTitle>
            <CardContent className="p-0 space-y-3 text-gray-700 dark:text-gray-300">
              <p>
                <span className="font-semibold">Atendimento Online (Chat):</span>
                <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                  <li>Segunda a Sexta: 18:00h às 22:00h</li>
                  <li>Sábado e Domingo: 10:00h às 22:00h</li>
                </ul>
              </p>
              <p className="font-semibold text-pessego-suave-700 dark:text-pessego-suave-300">
                Regra de Contagem: O tempo do pacote só é contado quando a Conselheira está online e respondendo ativamente.
              </p>
            </CardContent>
          </Card>

          <Card className="p-6 bg-pessego-suave-50 dark:bg-gray-800 border-2 border-pessego-suave-300">
            <CardTitle className="text-2xl font-bold text-pessego-suave-700 dark:text-pessego-suave-300 mb-4 flex items-center">
              <DollarSign className="w-6 h-6 mr-2" />
              Transparência Financeira
            </CardTitle>
            <CardContent className="p-0 text-gray-700 dark:text-gray-300">
              <p>
                Pagamentos via Cartão de Crédito estão sujeitos a um acréscimo de 3,99% sobre o valor total do pacote + R$ 0,39 por transação, referente às taxas da operadora.
              </p>
              <p className="mt-4 text-sm italic">
                *O processo de compra exige a aceitação do Termo de Confidencialidade e Boas Práticas antes do pagamento.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;