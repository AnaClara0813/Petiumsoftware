import React, { useEffect, useMemo, useState } from 'react';
import type { EapModule, EapSubmodule } from '../../data/eap-structure';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '../ui/breadcrumb';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '../ui/card';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CircleHelp,
  FileDown,
  LayoutGrid,
  List,
  Loader2,
  PlusCircle,
  Search,
  Sparkles,
  Trophy,
  UploadCloud,
  Wand2
} from 'lucide-react';

interface PetiumEapSubmoduleViewProps {
  module: EapModule;
  submodule: EapSubmodule;
}

const quickActionHints: { test: RegExp; hint: string }[] = [
  {
    test: /cadastrar|novo|criar/,
    hint: 'Inicie um fluxo guiado com validações automáticas do PETIUM.'
  },
  {
    test: /importar|planilha|upload|carregar/,
    hint: 'Faça upload seguro e acompanhe o progresso com feedback visual.'
  },
  {
    test: /exportar|gerar|pdf|imprimir/,
    hint: 'Gere documentos oficiais com a identidade PETIUM em segundos.'
  },
  {
    test: /atualizar|adicionar|registrar|inserir|lancar/,
    hint: 'Atualize dados críticos mantendo rastreabilidade completa.'
  },
  {
    test: /pesquisar|buscar|consultar|localizar/,
    hint: 'Localize registros instantaneamente com filtros inteligentes.'
  },
  {
    test: /solicitar|aprovar|validar/,
    hint: 'Controle aprovações com rastreabilidade e alertas automáticos.'
  }
];

function getQuickActionHint(action: string): string {
  if (!action) {
    return 'Execute rapidamente esta ação sem sair do módulo.';
  }

  const normalized = action.toLowerCase();
  const match = quickActionHints.find((item) => item.test.test(normalized));

  return match?.hint ?? 'Execute rapidamente esta ação sem sair do módulo.';
}

function getQuickActionIcon(action: string): LucideIcon {
  const normalized = action.toLowerCase();

  if (normalized.includes('cadastrar') || normalized.includes('novo') || normalized.includes('criar')) {
    return PlusCircle;
  }

  if (normalized.includes('import') || normalized.includes('planilha') || normalized.includes('upload')) {
    return UploadCloud;
  }

  if (normalized.includes('export') || normalized.includes('pdf') || normalized.includes('gerar') || normalized.includes('imprimir')) {
    return FileDown;
  }

  if (normalized.includes('atualizar') || normalized.includes('adicionar') || normalized.includes('registrar')) {
    return Wand2;
  }

  if (normalized.includes('pesquisar') || normalized.includes('buscar') || normalized.includes('consultar')) {
    return Search;
  }

  if (normalized.includes('validar') || normalized.includes('aprovar') || normalized.includes('solicitar')) {
    return CheckCircle2;
  }

  return ArrowRight;
}

export function PetiumEapSubmoduleView({ module, submodule }: PetiumEapSubmoduleViewProps) {
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const [loadingAction, setLoadingAction] = useState<string | null>(null);
  const [celebration, setCelebration] = useState<string | null>(null);
  const [layoutMode, setLayoutMode] = useState<'grid' | 'list'>('grid');

  const primaryQuickAction = useMemo(() => submodule.quickActions[0] ?? '', [submodule.quickActions]);
  const secondaryQuickActions = useMemo(
    () => submodule.quickActions.slice(1),
    [submodule.quickActions]
  );

  useEffect(() => {
    if (!celebration) {
      return;
    }

    const timeout = window.setTimeout(() => setCelebration(null), 3200);

    return () => window.clearTimeout(timeout);
  }, [celebration]);

  const handleQuickAction = (action: string) => {
    if (!action) {
      return;
    }

    setActiveAction(action);
    setLoadingAction(action);
    setCelebration(null);

    window.setTimeout(() => {
      setLoadingAction(null);
      setCelebration(action);
    }, 900);
  };

  const highlightLayout =
    layoutMode === 'grid'
      ? 'grid gap-4 sm:grid-cols-2 xl:grid-cols-3'
      : 'flex flex-col gap-3';

  return (
    <div className="space-y-12">
      <div className="space-y-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink className="text-muted-foreground hover:text-foreground">
                {module.label}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{submodule.label}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/80 p-6 shadow-[0_32px_70px_-45px_rgba(139,69,19,0.65)] sm:p-8">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-transparent dark:from-primary/25 dark:via-secondary/15" />
          <div className="pointer-events-none absolute -top-24 right-12 h-56 w-56 rounded-full bg-secondary/30 blur-3xl opacity-70" />
          <div className="pointer-events-none absolute bottom-0 left-6 h-32 w-32 bg-[radial-gradient(circle,rgba(255,215,0,0.18),transparent_60%)] opacity-70" />
          <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-4">
              <Badge className="w-fit border-none bg-primary/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-primary">
                {module.label}
              </Badge>
              <div className="space-y-3">
                <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                  {submodule.label}
                </h1>
                <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                  {submodule.description}
                </p>
              </div>
              <p className="text-sm text-muted-foreground md:text-base">
                {module.description}
              </p>
            </div>

            {primaryQuickAction && (
              <div className="w-full max-w-sm rounded-2xl border border-primary/30 bg-primary/5 p-5 shadow-inner shadow-primary/20 backdrop-blur-sm">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.35em] text-primary">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Ação principal
                </span>
                <p className="mt-3 text-sm text-muted-foreground">
                  {getQuickActionHint(primaryQuickAction)}
                </p>
                <Button
                  size="lg"
                  className="mt-4 w-full justify-between rounded-xl px-5 py-5 text-base"
                  onClick={() => handleQuickAction(primaryQuickAction)}
                >
                  <span className="flex items-center gap-3">
                    {loadingAction === primaryQuickAction ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <PlusCircle className="h-5 w-5" />
                    )}
                    <span className="text-left">
                      {loadingAction === primaryQuickAction ? 'Processando ação...' : primaryQuickAction}
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5" />
                </Button>
                <p className="mt-3 flex items-center gap-2 text-xs font-medium text-primary/80">
                  <Sparkles className="h-4 w-4" /> Recomendado pelo PETIUM para começar bem.
                </p>
              </div>
            )}
          </div>
        </div>

        {celebration && (
          <div className="flex items-center gap-3 rounded-2xl border border-secondary/40 bg-secondary/20 px-4 py-3 text-sm text-secondary-foreground shadow-sm animate-in fade-in-0 slide-in-from-top-2">
            <Trophy className="h-5 w-5" />
            <div className="flex flex-col">
              <span className="font-semibold">Parabéns!</span>
              <span className="text-xs text-secondary-foreground/80">
                A ação “{celebration}” foi concluída com sucesso. Continue acelerando o PETIUM!
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-foreground md:text-xl">
            Highlights operacionais
          </h2>
          <div className="flex items-center gap-1.5 rounded-full border border-border/60 bg-card/80 p-1">
            <Button
              type="button"
              variant={layoutMode === 'grid' ? 'secondary' : 'ghost'}
              size="sm"
              className={`h-8 rounded-full px-3 text-xs font-semibold ${
                layoutMode === 'grid'
                  ? 'bg-secondary text-secondary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              aria-pressed={layoutMode === 'grid'}
              onClick={() => setLayoutMode('grid')}
            >
              <LayoutGrid className="mr-1 h-3.5 w-3.5" /> Grid
            </Button>
            <Button
              type="button"
              variant={layoutMode === 'list' ? 'secondary' : 'ghost'}
              size="sm"
              className={`h-8 rounded-full px-3 text-xs font-semibold ${
                layoutMode === 'list'
                  ? 'bg-secondary text-secondary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              aria-pressed={layoutMode === 'list'}
              onClick={() => setLayoutMode('list')}
            >
              <List className="mr-1 h-3.5 w-3.5" /> Lista
            </Button>
          </div>
        </div>

        <div className={highlightLayout}>
          {submodule.highlights.map((highlight) => {
            const Icon = highlight.icon;

            return (
              <Card
                key={highlight.title}
                className={`group relative overflow-hidden border border-border/60 bg-card/90 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${
                  layoutMode === 'list' ? 'md:flex md:items-center md:justify-between' : ''
                }`}
              >
                <CardContent
                  className={`${
                    layoutMode === 'grid'
                      ? 'flex h-full flex-col gap-4 p-6'
                      : 'flex h-full flex-col gap-4 p-6 md:flex-row md:items-start md:gap-6'
                  }`}
                >
                  <span className="rounded-xl bg-primary/10 p-3 text-primary shadow-inner shadow-primary/10 transition-colors duration-200 group-hover:bg-primary/15 group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="space-y-2">
                    <CardTitle className="text-base font-semibold text-foreground">
                      {highlight.title}
                    </CardTitle>
                    <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                      {highlight.description}
                    </CardDescription>
                  </div>
                </CardContent>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-primary/40 via-secondary/50 to-transparent transition-transform duration-300 group-hover:scale-x-100" />
              </Card>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        {(secondaryQuickActions.length > 0 || !primaryQuickAction) && (
          <Card className="border border-primary/25 bg-card/90 shadow-[0_30px_60px_-40px_rgba(139,69,19,0.5)]">
            <CardHeader className="flex flex-col gap-3 pb-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-primary">
                <CircleHelp className="h-3.5 w-3.5" /> Fluxos inteligentes
              </div>
              <div className="space-y-1">
                <CardTitle className="text-lg font-semibold text-foreground">
                  Ações rápidas complementares
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  Dispare rotinas com feedback visual e acompanhe o status em tempo real.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {(secondaryQuickActions.length > 0 ? secondaryQuickActions : submodule.quickActions).map((action) => {
                const Icon = getQuickActionIcon(action);
                const isLoading = loadingAction === action;
                const isActive = activeAction === action;

                return (
                  <Button
                    key={action}
                    variant="ghost"
                    className={`group w-full items-start justify-start rounded-2xl border px-4 py-4 text-left text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? 'border-primary/40 bg-primary/10 shadow-[0_18px_32px_-18px_rgba(139,69,19,0.6)]'
                        : 'border-border/60 bg-card/80 hover:border-primary/30 hover:bg-primary/5'
                    }`}
                    onClick={() => handleQuickAction(action)}
                  >
                    <div className="flex w-full items-start gap-3">
                      <span
                        className={`rounded-xl p-2.5 text-primary transition-colors duration-200 ${
                          isActive
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-primary/10 group-hover:bg-primary group-hover:text-primary-foreground'
                        }`}
                      >
                        {isLoading ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Icon className="h-4 w-4" />
                        )}
                      </span>
                      <div className="flex-1 space-y-1">
                        <span className="block text-sm font-semibold text-foreground">
                          {action}
                        </span>
                        <span className="block text-xs font-medium leading-snug text-muted-foreground">
                          {getQuickActionHint(action)}
                        </span>
                      </div>
                      <ArrowUpRight className="mt-1 h-4 w-4 text-primary transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </Button>
                );
              })}
            </CardContent>
          </Card>
        )}

        <Card className="border border-border/60 bg-card/90 shadow-sm">
          <CardHeader className="flex flex-col gap-3 pb-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5" /> Qualidade garantida
            </div>
            <div className="space-y-1">
              <CardTitle className="text-lg font-semibold text-foreground">
                Boas práticas recomendadas
              </CardTitle>
              <CardDescription className="text-sm leading-relaxed">
                Diretrizes para garantir consistência, segurança e uma experiência premium.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {submodule.bestPractices.map((practice) => (
              <div
                key={practice}
                className="group flex items-start gap-3 rounded-2xl border border-border/60 bg-muted/30 px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/10"
              >
                <span className="mt-0.5 rounded-xl bg-muted p-2 text-primary shadow-inner shadow-primary/10">
                  <Sparkles className="h-4 w-4" />
                </span>
                <p className="text-sm leading-relaxed text-muted-foreground group-hover:text-foreground">
                  {practice}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
