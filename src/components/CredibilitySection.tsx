import { Shield, Zap, HeartHandshake } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: Shield,
    title: "Anonimato Garantido",
    description: "Não pedimos dados sensíveis. Seu nome e identidade permanecem 100% confidenciais.",
  },
  {
    icon: HeartHandshake,
    title: "Empatia Profissional",
    description: "Nossos mentores são treinados para oferecer suporte neutro e acolhedor, sem julgamentos.",
  },
  {
    icon: Zap,
    title: "Suporte Rápido",
    description: "Agende sessões flexíveis e encontre apoio quando você mais precisa, sem longas esperas.",
  },
];

const CredibilitySection = () => {
  return (
    <section id="confidencialidade" className="py-16 md:py-24 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        {/* Banner de Confidencialidade */}
        <div className="bg-pessego-suave-100 dark:bg-pessego-suave-900 p-6 md:p-10 rounded-xl text-center mb-16 shadow-inner">
          <h2 className="text-3xl md:text-4xl font-bold text-pessego-suave-700 dark:text-pessego-suave-300">
            100% Anônimo para Todos
          </h2>
          <p className="mt-2 text-lg text-pessego-suave-600 dark:text-pessego-suave-400">
            Apoio inclusivo e seguro, independentemente de quem você é ou o que está passando.
          </p>
        </div>

        {/* Ícones de Credibilidade */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center p-6 border-2 border-verde-agua-100 dark:border-verde-agua-900 transition-shadow hover:shadow-lg">
              <CardHeader className="flex flex-col items-center p-0 mb-4">
                <feature.icon className="w-10 h-10 text-verde-agua-500 mb-3" />
                <CardTitle className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-gray-500 dark:text-gray-400">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CredibilitySection;