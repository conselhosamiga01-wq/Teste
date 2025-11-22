import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import PackagesSection from "@/components/PackagesSection";
import SchedulingSection from "@/components/SchedulingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ChatInterface from "@/components/ChatInterface";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { useAuthStatus } from "@/hooks/use-auth-status";
import { Separator } from "@/components/ui/separator";
import { useLocation } from "react-router-dom";

const Index = () => {
  const { isAuthenticated, isLoading } = useAuthStatus();
  const location = useLocation();
  const showScheduling = location.hash === '#agendamento';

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
            {/* Nota: A lógica de 'pacote ativo' deve ser implementada aqui com Supabase para produção. */}
            <ChatInterface />
          </div>
        ) : (
          <>
            <HeroSection />
            <AboutSection />
            <Separator className="my-8 bg-pessego-suave-200 dark:bg-gray-700" />
            <TestimonialsSection />
            <Separator className="my-8 bg-verde-agua-200 dark:bg-gray-700" />
            <PackagesSection />
            
            {showScheduling && (
              <>
                <Separator className="my-8 bg-pessego-suave-200 dark:bg-gray-700" />
                <SchedulingSection />
              </>
            )}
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