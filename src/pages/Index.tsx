import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CredibilitySection from "@/components/CredibilitySection";
import PackagesSection from "@/components/PackagesSection";
import SchedulingSection from "@/components/SchedulingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ChatInterface from "@/components/ChatInterface";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { useAuthStatus } from "@/hooks/use-auth-status";
import { Separator } from "@/components/ui/separator";

const Index = () => {
  const { isAuthenticated, isLoading } = useAuthStatus();

  if (isLoading) {
    // Opcional: Adicionar um Skeleton Loader aqui
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-500">Carregando...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {isAuthenticated ? (
          <div className="container mx-auto py-12 px-4">
            <h1 className="text-3xl font-bold mb-8 text-center text-verde-agua-700 dark:text-verde-agua-300">
              Bem-vindo(a) ao seu Espaço de Apoio
            </h1>
            <ChatInterface />
          </div>
        ) : (
          <>
            <HeroSection />
            <CredibilitySection />
            <Separator className="my-8 bg-pessego-suave-200 dark:bg-gray-700" />
            <TestimonialsSection />
            <Separator className="my-8 bg-verde-agua-200 dark:bg-gray-700" />
            <PackagesSection />
            <Separator className="my-8 bg-pessego-suave-200 dark:bg-gray-700" />
            <SchedulingSection />
          </>
        )}
      </main>
      
      <footer className="mt-auto">
        <MadeWithDyad />
      </footer>
    </div>
  );
};

export default Index;