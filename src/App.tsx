import React, { useEffect, useMemo, useState } from 'react';
import { PetiumLandingPage } from './components/PetiumLandingPage';
import { PetiumLogin } from './components/autenticacao/PetiumLogin';
import { PetiumCadastro } from './components/autenticacao/PetiumCadastro';
import { PetiumRecuperacaoSenha } from './components/autenticacao/PetiumRecuperacaoSenha';
import { PetiumSidebar } from './components/PetiumSidebar';
import { Button } from './components/ui/button';
import { Menu, X, Bell, User } from 'lucide-react';
import { PetiumEapSubmoduleView } from './components/eap/PetiumEapSubmoduleView';
import { eapModules } from './data/eap-structure';

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'login' | 'cadastro' | 'recovery' | 'dashboard'>('landing');
  const [activeModuleId, setActiveModuleId] = useState(eapModules[0]?.id ?? '');
  const [activeSubmoduleId, setActiveSubmoduleId] = useState(
    eapModules[0]?.submodules[0]?.id ?? ''
  );
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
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

  const containerStyles: React.CSSProperties = { width: 'min(90%, 1280px)' };

  return (
    <div className="flex min-h-screen bg-[#f6f1e7]">
      <PetiumSidebar
        activeModuleId={activeModule?.id ?? ''}
        activeSubmoduleId={activeSubmodule?.id ?? ''}
        onModuleChange={handleModuleChange}
        onSubmoduleChange={handleSubmoduleChange}
        collapsed={sidebarCollapsed}
      />

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="border-b border-[#e4d8c4] bg-white">
          <div
            className="mx-auto flex w-full flex-col gap-6 py-6 lg:flex-row lg:items-start lg:justify-between"
            style={containerStyles}
          >
            <div className="flex flex-1 flex-col gap-4">
              <div className="flex items-start gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="h-10 w-10 rounded-full border border-[#d9cdb6] bg-white text-[#5f5647] hover:bg-[#f2eadc]"
                aria-label="Alternar menu lateral"
              >
                {sidebarCollapsed ? <Menu className="h-5 w-5" /> : <X className="h-5 w-5" />}
              </Button>

                {activeModule && activeSubmodule && (
                  <div className="flex flex-1 flex-col gap-4">
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b59b69]">
                        {activeModule.label}
                      </p>
                      <h1 className="text-2xl font-semibold text-[#2f281e] sm:text-3xl">
                        {activeSubmodule.label}
                      </h1>
                      <span className="block h-[2px] w-16 rounded-full bg-[#c8a24e]" />
                    </div>
                    <p className="max-w-2xl text-sm text-[#6b6254] sm:text-base">
                      {activeModule.description}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden text-right sm:block">
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#b59b69]">
                  Hoje
                </span>
                <p className="mt-1 text-sm font-medium text-[#2f281e]">
                  {new Date().toLocaleDateString('pt-BR', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 rounded-full border border-[#d9cdb6] bg-[#fdfbf7] text-[#5f5647] hover:bg-[#f2eadc]"
                aria-label="Notificações"
              >
                <Bell className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 rounded-full border border-[#d9cdb6] bg-[#fdfbf7] text-[#5f5647] hover:bg-[#f2eadc]"
                aria-label="Perfil do usuário"
              >
                <User className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="h-10 rounded-full border border-[#d9cdb6] px-5 text-[#5f5647] hover:bg-[#f2eadc]"
              >
                Sair
              </Button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-[#f6f1e7]">
          <div className="mx-auto w-full py-10 sm:py-12" style={containerStyles}>
            {activeModule && activeSubmodule && (
              <PetiumEapSubmoduleView module={activeModule} submodule={activeSubmodule} />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
