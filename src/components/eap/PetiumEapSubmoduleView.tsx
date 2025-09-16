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
      ? 'grid gap-6 sm:grid-cols-2 xl:grid-cols-3'
      : 'flex flex-col gap-6';

  return (
    <div className="space-y-12">
      <div className="space-y-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink className="text-[#6b6254] hover:text-[#2f281e]">
                {module.label}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{submodule.label}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <section className="rounded-3xl border border-[#e4d8c4] bg-white p-8 shadow-[0_18px_48px_rgba(0,0,0,0.08)]">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="space-y-5">
              <Badge className="w-fit border border-[#c8a24e] bg-[#fff9f0] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.32em] text-[#b59b69]">
                {module.label}
              </Badge>
              <div className="space-y-4">
                <div>
                  <h1 className="text-3xl font-semibold text-[#2f281e] sm:text-4xl">
                    {submodule.label}
                  </h1>
                  <span className="mt-3 block h-[2px] w-20 rounded-full bg-[#c8a24e]" />
                </div>
                <p className="text-base leading-relaxed text-[#6b6254]">
                  {submodule.description}
                </p>
                <p className="text-sm text-[#8a7f6d]">
                  {module.description}
                </p>
              </div>
            </div>

            {primaryQuickAction && (
              <div className="w-full max-w-sm rounded-3xl border border-[#e4d8c4] bg-[#fff9f0] p-6 shadow-[0_12px_28px_rgba(0,0,0,0.06)]">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#b59b69]">
                  <CheckCircle2 className="h-4 w-4" /> Ação principal
                </span>
                <p className="mt-4 text-sm text-[#6b6254]">
                  {getQuickActionHint(primaryQuickAction)}
                </p>
                <Button
                  variant="ghost"
                  size="lg"
                  className="mt-6 w-full justify-between rounded-2xl border border-[#c8a24e] bg-[#c8a24e] px-6 py-6 text-base font-semibold text-white hover:bg-[#d8b86f]"
                  onClick={() => handleQuickAction(primaryQuickAction)}
                >
                  <span className="flex items-center gap-3">
                    {loadingAction === primaryQuickAction ? (
                      <Loader2 className="h-5 w-5" />
                    ) : (
                      <PlusCircle className="h-5 w-5" />
                    )}
                    <span className="text-left">
                      {loadingAction === primaryQuickAction ? 'Processando ação...' : primaryQuickAction}
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5" />
                </Button>
                <p className="mt-4 flex items-center gap-2 text-xs font-medium text-[#b59b69]">
                  <Sparkles className="h-4 w-4" /> Recomendado para começar pelo essencial.
                </p>
              </div>
            )}
          </div>
        </section>

        {celebration && (
          <div className="flex items-center gap-3 rounded-3xl border border-[#e4d8c4] bg-white px-6 py-4 text-sm text-[#2f281e] shadow-[0_12px_28px_rgba(0,0,0,0.06)]">
            <Trophy className="h-5 w-5 text-[#c8a24e]" />
            <div className="flex flex-col gap-1">
              <span className="font-semibold">Parabéns!</span>
              <span className="text-xs text-[#6b6254]">
                A ação “{celebration}” foi concluída com sucesso. Continue acelerando o PETIUM!
              </span>
            </div>
          </div>
        )}
      </div>

      <section className="space-y-6 rounded-3xl border border-[#e4d8c4] bg-white p-8 shadow-[0_18px_48px_rgba(0,0,0,0.08)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-3">
            <div>
              <h2 className="text-xl font-semibold text-[#2f281e]">
                Highlights operacionais
              </h2>
              <span className="mt-2 block h-[2px] w-16 rounded-full bg-[#c8a24e]" />
            </div>
            <p className="text-sm text-[#6b6254] max-w-2xl">
              Revisão rápida dos indicadores mais relevantes para o submódulo.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-[#e4d8c4] bg-[#fdfaf4] p-1.5">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className={`h-9 rounded-full px-4 text-xs font-semibold ${
                layoutMode === 'grid'
                  ? 'border border-[#c8a24e] bg-white text-[#2f281e]'
                  : 'text-[#6b6254]'
              }`}
              aria-pressed={layoutMode === 'grid'}
              onClick={() => setLayoutMode('grid')}
            >
              <LayoutGrid className="mr-2 h-4 w-4" /> Grid
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className={`h-9 rounded-full px-4 text-xs font-semibold ${
                layoutMode === 'list'
                  ? 'border border-[#c8a24e] bg-white text-[#2f281e]'
                  : 'text-[#6b6254]'
              }`}
              aria-pressed={layoutMode === 'list'}
              onClick={() => setLayoutMode('list')}
            >
              <List className="mr-2 h-4 w-4" /> Lista
            </Button>
          </div>
        </div>

        <div className={highlightLayout}>
          {submodule.highlights.map((highlight) => {
            const Icon = highlight.icon;

            return (
              <Card
                key={highlight.title}
                className={`border border-[#e4d8c4] bg-white shadow-[0_12px_32px_rgba(0,0,0,0.06)] ${
                  layoutMode === 'list' ? 'md:flex md:items-start md:justify-between' : ''
                } rounded-3xl`}
              >
                <CardContent
                  className={`${
                    layoutMode === 'grid'
                      ? 'flex h-full flex-col gap-6 p-8'
                      : 'flex h-full flex-col gap-6 p-8 md:flex-row md:items-start md:gap-8'
                  }`}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e4d8c4] bg-[#fff9f0] text-[#c8a24e]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="space-y-3">
                    <CardTitle className="text-lg font-semibold text-[#2f281e]">
                      {highlight.title}
                    </CardTitle>
                    <CardDescription className="text-sm leading-relaxed text-[#6b6254]">
                      {highlight.description}
                    </CardDescription>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        {(secondaryQuickActions.length > 0 || !primaryQuickAction) && (
          <Card className="rounded-3xl border border-[#e4d8c4] bg-white shadow-[0_18px_48px_rgba(0,0,0,0.08)]">
            <CardHeader className="gap-4 px-8 pt-8">
              <div className="space-y-2">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.32em] text-[#b59b69]">
                    Fluxos inteligentes
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-[#2f281e]">
                    Ações rápidas complementares
                  </h3>
                  <span className="mt-2 block h-[2px] w-16 rounded-full bg-[#c8a24e]" />
                </div>
                <CardDescription className="text-sm leading-relaxed text-[#6b6254]">
                  Dispare rotinas com clareza e acompanhe o status em tempo real.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 px-8 pb-8">
              {(secondaryQuickActions.length > 0 ? secondaryQuickActions : submodule.quickActions).map((action) => {
                const Icon = getQuickActionIcon(action);
                const isLoading = loadingAction === action;
                const isActive = activeAction === action;

                return (
                  <Button
                    key={action}
                    variant="ghost"
                    className={`flex w-full items-start justify-between rounded-2xl border px-5 py-4 text-left text-sm font-semibold ${
                      isActive
                        ? 'border-[#c8a24e] bg-[#fff9f0] text-[#2f281e] shadow-[0_10px_26px_rgba(0,0,0,0.08)]'
                        : 'border-[#e4d8c4] bg-white text-[#5f5647] hover:bg-[#fdf5e6]'
                    }`}
                    onClick={() => handleQuickAction(action)}
                  >
                    <div className="flex w-full items-start gap-4">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-2xl border ${
                          isActive
                            ? 'border-[#c8a24e] bg-[#c8a24e] text-white'
                            : 'border-[#e4d8c4] bg-[#fff9f0] text-[#c8a24e]'
                        }`}
                      >
                        {isLoading ? <Loader2 className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                      </span>
                      <div className="flex-1 space-y-1">
                        <span className="block text-sm font-semibold text-[#2f281e]">
                          {action}
                        </span>
                        <span className="block text-xs leading-snug text-[#6b6254]">
                          {getQuickActionHint(action)}
                        </span>
                      </div>
                      <ArrowUpRight className="mt-1 h-4 w-4 text-[#c8a24e]" />
                    </div>
                  </Button>
                );
              })}
            </CardContent>
          </Card>
        )}

        <Card className="rounded-3xl border border-[#e4d8c4] bg-white shadow-[0_18px_48px_rgba(0,0,0,0.08)]">
          <CardHeader className="gap-4 px-8 pt-8">
            <div className="space-y-2">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.32em] text-[#b59b69]">
                  Qualidade garantida
                </span>
                <h3 className="mt-3 text-xl font-semibold text-[#2f281e]">
                  Boas práticas recomendadas
                </h3>
                <span className="mt-2 block h-[2px] w-16 rounded-full bg-[#c8a24e]" />
              </div>
              <CardDescription className="text-sm leading-relaxed text-[#6b6254]">
                Diretrizes para garantir consistência, segurança e uma experiência premium.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 px-8 pb-8">
            {submodule.bestPractices.map((practice) => (
              <div
                key={practice}
                className="flex items-start gap-3 rounded-2xl border border-[#e4d8c4] bg-[#fdfaf4] px-4 py-4"
              >
                <span className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-2xl border border-[#e4d8c4] bg-white text-[#c8a24e]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <p className="text-sm leading-relaxed text-[#5f5647]">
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
