import React, { useEffect, useMemo, useState } from 'react';
import { PetiumLandingPage } from './components/PetiumLandingPage';
import { PetiumLogin } from './components/autenticacao/PetiumLogin';
import { PetiumCadastro } from './components/autenticacao/PetiumCadastro';
import { PetiumRecuperacaoSenha } from './components/autenticacao/PetiumRecuperacaoSenha';
import { PetiumSidebar } from './components/PetiumSidebar';
import { Button } from './components/ui/button';
import { Moon, Sun, Menu, X, Bell, User } from 'lucide-react';
import { PetiumEapSubmoduleView } from './components/eap/PetiumEapSubmoduleView';
import { eapModules } from './data/eap-structure';

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'login' | 'cadastro' | 'recovery' | 'dashboard'>('landing');
  const [activeModuleId, setActiveModuleId] = useState(eapModules[0]?.id ?? '');
  const [activeSubmoduleId, setActiveSubmoduleId] = useState(
    eapModules[0]?.submodules[0]?.id ?? ''
  );
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const activeModule = useMemo(() => {
    return (
      eapModules.find((module) => module.id === activeModuleId) ?? eapModules[0]
    );
  }, [activeModuleId]);

  const activeSubmodule = useMemo(() => {
    if (!activeModule) {
      return undefined;
    }

    return (
      activeModule.submodules.find((submodule) => submodule.id === activeSubmoduleId) ??
      activeModule.submodules[0]
    );
  }, [activeModule, activeSubmoduleId]);

  useEffect(() => {
    if (!activeModule) {
      return;
    }

    const hasActiveSubmodule = activeModule.submodules.some(
      (submodule) => submodule.id === activeSubmoduleId
    );

    if (!hasActiveSubmodule) {
      setActiveSubmoduleId(activeModule.submodules[0]?.id ?? '');
    }
  }, [activeModule, activeSubmoduleId]);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView('landing');
    setActiveModuleId(eapModules[0]?.id ?? '');
    setActiveSubmoduleId(eapModules[0]?.submodules[0]?.id ?? '');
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

  const handleModuleChange = (moduleId: string) => {
    if (!moduleId) {
      return;
    }

    if (moduleId === activeModuleId) {
      return;
    }

    const module = eapModules.find((item) => item.id === moduleId);
    setActiveModuleId(moduleId);

    if (module?.submodules?.length) {
      setActiveSubmoduleId(module.submodules[0].id);
    }
  };

  const handleSubmoduleChange = (submoduleId: string) => {
    if (!submoduleId) {
      return;
    }

    setActiveSubmoduleId(submoduleId);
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

  return (
    <div className={`flex h-screen bg-background ${darkMode ? 'dark' : ''}`}>
      {/* Sidebar */}
      <PetiumSidebar
        activeModuleId={activeModule?.id ?? ''}
        activeSubmoduleId={activeSubmodule?.id ?? ''}
        onModuleChange={handleModuleChange}
        onSubmoduleChange={handleSubmoduleChange}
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

            {activeModule && activeSubmodule && (
              <div className="hidden md:flex flex-col">
                <span className="text-xs uppercase tracking-wide text-muted-foreground">
                  {activeModule.label}
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {activeSubmodule.label}
                </span>
              </div>
            )}

            <div className="hidden lg:block">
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
          {activeModule && activeSubmodule && (
            <PetiumEapSubmoduleView module={activeModule} submodule={activeSubmodule} />
          )}
        </main>
      </div>
    </div>
  );
}