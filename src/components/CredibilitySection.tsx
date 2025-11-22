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
        <div className="bg-pessego-suave-100 dark:bg-pessego-suave-900 p-8 md:p-12 rounded-2xl text-center mb-16 shadow-lg border border-pessego-suave-200 dark:border-pessego-suave-800">
          <h2 className="text-3xl md:text-4xl font-extrabold text-pessego-suave-700 dark:text-pessego-suave-300">
            100% Anônimo para Todos
          </h2>
          <p className="mt-3 text-xl text-pessego-suave-600 dark:text-pessego-suave-400">
            Apoio inclusivo e seguro, independentemente de quem você é ou o que está passando.
          </p>
        </div>

        {/* Ícones de Credibilidade */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center p-8 border-2 border-verde-agua-100 dark:border-verde-agua-900 transition-shadow hover:shadow-xl hover:border-verde-agua-300">
              <CardHeader className="flex flex-col items-center p-0 mb-4">
                <div className="p-3 rounded-full bg-verde-agua-50 dark:bg-verde-agua-900 mb-4">
                    <feature.icon className="w-8 h-8 text-verde-agua-600 dark:text-verde-agua-400" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-900 dark:text-gray-50">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-gray-500 dark:text-gray-400 mt-2">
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