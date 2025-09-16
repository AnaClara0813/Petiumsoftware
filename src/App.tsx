import React, { useEffect, useMemo, useState } from 'react';
import { PetiumLandingPage } from './components/PetiumLandingPage';
import { PetiumLogin } from './components/autenticacao/PetiumLogin';
import { PetiumCadastro } from './components/autenticacao/PetiumCadastro';
import { PetiumRecuperacaoSenha } from './components/autenticacao/PetiumRecuperacaoSenha';
import { PetiumSidebar } from './components/PetiumSidebar';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from './components/ui/popover';
import { Tooltip, TooltipContent, TooltipTrigger } from './components/ui/tooltip';
import { PetiumLogo } from './components/PetiumLogo';
import {
  CircleHelp,
  Moon,
  Sun,
  Menu,
  X,
  Bell,
  User,
  Sparkles,
  SlidersHorizontal
} from 'lucide-react';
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
        <header className="relative h-20 overflow-hidden border-b border-border/60 bg-card/80 px-4 sm:px-6">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/12 via-accent/12 to-transparent dark:from-primary/25 dark:via-accent/15" />
            <div className="absolute -top-16 left-16 h-40 w-40 rounded-full bg-secondary/25 blur-3xl dark:bg-secondary/30" />
            <div className="absolute -bottom-24 right-0 h-48 w-48 rounded-full bg-primary/20 blur-3xl dark:bg-primary/30" />
            <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(circle_at_14px_14px,rgba(255,215,0,0.08),transparent_60%)] [background-size:140px_140px]" />
          </div>
          <div className="relative z-10 flex h-full w-full items-center justify-between gap-6">
            <div className="flex flex-1 items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="hidden h-9 w-9 rounded-full bg-primary/10 text-primary hover:bg-primary/20 lg:flex"
                aria-label="Alternar menu lateral"
              >
                {sidebarCollapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />}
              </Button>

              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.35em] text-primary shadow-sm">
                    <Sparkles className="h-3 w-3" /> Painel PETIUM
                  </span>
                  <PetiumLogo size="sm" variant="text" className="hidden xl:flex" />
                </div>

                {activeModule && activeSubmodule && (
                  <>
                    <div className="flex flex-wrap items-center gap-2 md:gap-3">
                      <span className="text-lg font-semibold text-foreground md:text-xl">
                        {activeSubmodule.label}
                      </span>
                      <Badge className="border-none bg-primary/15 text-primary shadow-sm">
                        {activeModule.label}
                      </Badge>
                    </div>
                    <p className="hidden max-w-xl text-xs text-muted-foreground md:block">
                      {activeModule.description}
                    </p>
                  </>
                )}
              </div>
            </div>

            <div className="hidden shrink-0 flex-col items-end gap-1 text-right lg:flex">
              <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-secondary/80">
                Hoje
              </span>
              <p className="text-sm font-medium text-foreground">
                {new Date().toLocaleDateString('pt-BR', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-9 w-9 rounded-full bg-primary/10 text-primary hover:bg-primary/20"
                    aria-label="Assistente contextual"
                  >
                    <CircleHelp className="h-4 w-4" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  align="end"
                  className="w-80 rounded-2xl border border-primary/30 bg-background/95 shadow-[0_20px_45px_-20px_rgba(139,69,19,0.55)] backdrop-blur-sm"
                >
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <span className="rounded-full bg-primary p-2 text-primary-foreground shadow-sm">
                        <CircleHelp className="h-4 w-4" />
                      </span>
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-foreground">Assistente contextual</p>
                        <p className="text-xs text-muted-foreground">
                          Entenda rapidamente como aproveitar cada bloco do submódulo ativo.
                        </p>
                      </div>
                    </div>
                    <ul className="space-y-2 text-xs text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <Sparkles className="mt-0.5 h-3.5 w-3.5 text-secondary" />
                        <span>Revise os destaques para priorizar automações críticas do PETIUM.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CircleHelp className="mt-0.5 h-3.5 w-3.5 text-primary" />
                        <span>Use as ações rápidas para configurar fluxos sem sair desta tela.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <SlidersHorizontal className="mt-0.5 h-3.5 w-3.5 text-muted-foreground" />
                        <span>Personalize a visualização em “Opções de layout” conforme sua rotina.</span>
                      </li>
                    </ul>
                  </div>
                </PopoverContent>
              </Popover>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleDarkMode}
                    className="h-9 w-9 rounded-full border border-transparent bg-card/80 text-foreground hover:border-primary/40 hover:bg-primary/10"
                    aria-label="Alternar tema"
                  >
                    {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">Alternar tema</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="relative h-9 w-9 rounded-full bg-card/80 text-foreground hover:bg-secondary/20"
                    aria-label="Notificações"
                  >
                    <Bell className="h-4 w-4" />
                    <span className="absolute top-1.5 right-1.5 inline-flex h-2.5 w-2.5 animate-ping rounded-full bg-secondary/60" />
                    <span className="absolute top-1.5 right-1.5 inline-flex h-2.5 w-2.5 rounded-full bg-secondary shadow-[0_0_0_2px_rgba(255,255,255,0.65)] dark:shadow-[0_0_0_2px_rgba(26,22,17,0.8)]" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">Alertas do painel</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="hidden h-9 w-9 rounded-full border border-border/60 bg-card/80 text-muted-foreground hover:border-primary/60 hover:text-primary sm:flex"
                    aria-label="Perfil do usuário"
                  >
                    <User className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">Perfil</TooltipContent>
              </Tooltip>

              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="h-9 rounded-full border-destructive/40 px-4 text-destructive shadow-sm hover:border-destructive hover:bg-destructive hover:text-destructive-foreground"
              >
                Sair
              </Button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="relative flex-1 overflow-y-auto">
          <div className="pointer-events-none absolute inset-0 opacity-80 [background-image:radial-gradient(circle_at_20%_0%,rgba(212,175,55,0.18),transparent_55%)] dark:opacity-60" />
          <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(circle_at_10px_10px,rgba(244,228,188,0.18),transparent_60%)] [background-size:180px_180px] opacity-40" />
          <div className="relative z-10 p-6 sm:p-8">
            {activeModule && activeSubmodule && (
              <PetiumEapSubmoduleView module={activeModule} submodule={activeSubmodule} />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}