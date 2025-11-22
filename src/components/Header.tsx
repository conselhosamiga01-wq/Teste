import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { LogOut, Menu, X } from 'lucide-react';
import AuthModal from './AuthModal';
import { useAuthStatus } from '@/hooks/use-auth-status';
import { supabase } from '../lib/supabase';
import { showSuccess, showError } from '@/utils/toast';
import { useIsMobile } from '@/hooks/use-mobile';

const NavLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a
    href={href}
    className="text-gray-700 hover:text-verde-agua-500 transition-colors font-medium dark:text-gray-300 dark:hover:text-verde-agua-300"
  >
    {children}
  </a>
);

const Header = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated } = useAuthStatus();
  const isMobile = useIsMobile();

  const handleLogout = async () => {
    try {
      if (!supabase) throw new Error("Supabase client not initialized.");
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      showSuccess('Você saiu com segurança.');
    } catch (error: any) {
      showError(error.message || 'Erro ao sair.');
    }
  };

  const navItems = (
    <>
      <NavLink href="#servicos">Serviços</NavLink>
      <NavLink href="#agendamento">Agendamento</NavLink>
      <NavLink href="#confidencialidade">Confidencialidade</NavLink>
    </>
  );

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-white/90 backdrop-blur-sm dark:bg-gray-900/90">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <div className="text-2xl font-extrabold text-verde-agua-600 dark:text-verde-agua-400">
            Conselhos de Amiga
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems}
            {isAuthenticated ? (
              <Button 
                onClick={handleLogout} 
                variant="ghost" 
                className="text-pessego-suave-600 hover:bg-pessego-suave-50 dark:text-pessego-suave-400 dark:hover:bg-gray-800"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sair
              </Button>
            ) : (
              <Button 
                onClick={() => setIsModalOpen(true)} 
                className="bg-pessego-suave-500 hover:bg-pessego-suave-600 text-white"
              >
                Área do Cliente
              </Button>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            {isAuthenticated ? (
              <Button 
                onClick={handleLogout} 
                variant="ghost" 
                size="icon"
                className="text-pessego-suave-600 dark:text-pessego-suave-400"
              >
                <LogOut className="w-5 h-5" />
              </Button>
            ) : (
              <Button 
                onClick={() => setIsModalOpen(true)} 
                className="bg-pessego-suave-500 hover:bg-pessego-suave-600 text-white text-sm h-8 px-3"
              >
                Cliente
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 dark:text-gray-300"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobile && isMenuOpen && (
          <div className="md:hidden bg-white dark:bg-gray-900 border-t pb-4">
            <nav className="flex flex-col items-center space-y-3 pt-4">
              {navItems}
            </nav>
          </div>
        )}
      </header>
      <AuthModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default Header;