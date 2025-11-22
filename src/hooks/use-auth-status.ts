import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase'; // Assumindo que o Supabase foi configurado em src/lib/supabase.ts

interface AuthStatus {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: any;
}

export const useAuthStatus = (): AuthStatus => {
  const [status, setStatus] = useState<AuthStatus>({
    isAuthenticated: false,
    isLoading: true,
    user: null,
  });

  useEffect(() => {
    const checkUser = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        setStatus({
          isAuthenticated: !!user,
          isLoading: false,
          user: user,
        });
      } catch (error) {
        console.error("Erro ao verificar status de autenticação:", error);
        setStatus({
          isAuthenticated: false,
          isLoading: false,
          user: null,
        });
      }
    };

    checkUser();

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setStatus({
        isAuthenticated: !!session?.user,
        isLoading: false,
        user: session?.user || null,
      });
    });

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  return status;
};