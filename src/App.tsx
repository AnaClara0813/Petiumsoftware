import React, { useState } from 'react';
import { PetiumLandingPage } from './components/PetiumLandingPage';
import { PetiumLogin } from './components/autenticacao/PetiumLogin';
import { PetiumCadastro } from './components/autenticacao/PetiumCadastro';
import { PetiumRecuperacaoSenha } from './components/autenticacao/PetiumRecuperacaoSenha';
import { PetiumSidebar } from './components/PetiumSidebar';
import { PetiumDashboard } from './components/dashboard/PetiumDashboard';
import { PetiumAgenda } from './components/agenda/PetiumAgenda';
import { PetiumPets } from './components/pets/PetiumPets';
import { PetiumFinanceiro } from './components/financeiro/PetiumFinanceiro';
import { PetiumClientes } from './components/clientes/PetiumClientes';
import { PetiumRelatorios } from './components/relatorios/PetiumRelatorios';
import { PetiumConfiguracoes } from './components/configuracoes/PetiumConfiguracoes';
import { PetiumNotificacoes } from './components/comunicacao/PetiumNotificacoes';
import { PetiumAjuda } from './components/suporte/PetiumAjuda';
import { PetiumServicos } from './components/servicos/PetiumServicos';
import { PetiumEstoque } from './components/estoque/PetiumEstoque';
import { PetiumUsuarios } from './components/usuarios/PetiumUsuarios';
import { Button } from './components/ui/button';
import { Moon, Sun, Menu, X, Bell, User } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'login' | 'cadastro' | 'recovery' | 'dashboard'>('landing');
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView('landing');
    setActiveSection('dashboard');
  };

  const handleGoToCadastro = () => {
    setCurrentView('cadastro');
  };

  const handleGoToLogin = () => {
    setCurrentView('login');
  };

  const handleGoToRecovery = () => {
    setCurrentView('recovery');
  };

  const handleCadastroComplete = () => {
    setCurrentView('login');
  };

  const handleLandingLogin = () => {
    setCurrentView('login');
  };

  const handleLandingSignup = () => {
    setCurrentView('cadastro');
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  // Renderizar telas de autenticação
  if (!isAuthenticated) {
    if (currentView === 'landing') {
      return (
        <PetiumLandingPage 
          onLogin={handleLandingLogin}
          onSignup={handleLandingSignup}
        />
      );
    }

    if (currentView === 'cadastro') {
      return (
        <PetiumCadastro 
          onComplete={handleCadastroComplete} 
          onBackToLogin={handleGoToLogin}
        />
      );
    }

    if (currentView === 'recovery') {
      return (
        <PetiumRecuperacaoSenha 
          onComplete={handleGoToLogin}
          onBack={handleGoToLogin}
        />
      );
    }

    if (currentView === 'login') {
      return (
        <PetiumLogin 
          onLogin={handleLogin} 
          onGoToCadastro={handleGoToCadastro}
          onGoToRecovery={handleGoToRecovery}
        />
      );
    }
  }

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <PetiumDashboard />;
      case 'agenda':
        return <PetiumAgenda />;
      case 'clientes':
        return <PetiumClientes />;
      case 'pets':
        return <PetiumPets />;
      case 'servicos':
        return <PetiumServicos />;
      case 'estoque':
        return <PetiumEstoque />;
      case 'financeiro':
        return <PetiumFinanceiro />;
      case 'relatorios':
        return <PetiumRelatorios />;
      case 'comunicacao':
        return <PetiumNotificacoes />;
      case 'usuarios':
        return <PetiumUsuarios />;
      case 'configuracoes':
        return <PetiumConfiguracoes />;
      case 'ajuda':
        return <PetiumAjuda />;
      default:
        return <PetiumDashboard />;
    }
  };

  return (
    <div className={`flex h-screen bg-background ${darkMode ? 'dark' : ''}`}>
      {/* Sidebar */}
      <PetiumSidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        collapsed={sidebarCollapsed}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="h-16 border-b border-border bg-card flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="lg:flex hidden"
            >
              {sidebarCollapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />}
            </Button>
            
            <div className="hidden md:block">
              <p className="text-sm text-muted-foreground">
                {new Date().toLocaleDateString('pt-BR', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleDarkMode}
              className="w-9 h-9 p-0"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="w-9 h-9 p-0"
            >
              <Bell className="h-4 w-4" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="w-9 h-9 p-0"
            >
              <User className="h-4 w-4" />
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
            >
              Sair
            </Button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}