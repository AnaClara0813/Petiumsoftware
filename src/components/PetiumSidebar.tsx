import React, { useEffect, useState } from 'react';
import { PetiumLogo } from './PetiumLogo';
import { Button } from './ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from './ui/accordion';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { eapModules } from '../data/eap-structure';
import type { EapModule } from '../data/eap-structure';

interface PetiumSidebarProps {
  activeModuleId: string;
  activeSubmoduleId: string;
  onModuleChange?: (moduleId: string) => void;
  onSubmoduleChange?: (submoduleId: string) => void;
  collapsed?: boolean;
}

function ModuleAccordion({
  module,
  activeModuleId,
  activeSubmoduleId,
  onModuleChange,
  onSubmoduleChange
}: {
  module: EapModule;
  activeModuleId: string;
  activeSubmoduleId: string;
  onModuleChange?: (moduleId: string) => void;
  onSubmoduleChange?: (submoduleId: string) => void;
}) {
  const isActiveModule = activeModuleId === module.id;

  return (
    <AccordionItem value={module.id} className="border-none">
      <AccordionTrigger
        className={`group relative overflow-hidden rounded-2xl px-4 py-4 text-left transition-all duration-200 hover:no-underline ${
          isActiveModule
            ? 'bg-gradient-to-r from-primary/90 via-accent-copper/85 to-secondary/75 text-primary-foreground shadow-[0_18px_35px_-18px_rgba(139,69,19,0.55)] ring-1 ring-secondary/40'
            : 'text-foreground hover:bg-sidebar-accent/70'
        }`}
        onClick={() => onModuleChange?.(module.id)}
      >
        <div className="flex items-start gap-3 text-left">
          <span
            className={`rounded-xl p-2.5 shadow-sm transition-all duration-200 ${
              isActiveModule
                ? 'bg-primary/90 text-primary-foreground shadow-primary/30 ring-1 ring-secondary/50'
                : 'bg-muted text-muted-foreground group-hover:bg-primary/15 group-hover:text-primary'
            }`}
          >
            <module.icon className="h-5 w-5" />
          </span>
          <div className="space-y-1">
            <p className="text-sm font-semibold leading-tight tracking-tight">
              {module.label}
            </p>
            <p className="text-xs leading-snug text-muted-foreground/80">
              {module.description}
            </p>
          </div>
        </div>
      </AccordionTrigger>
      <AccordionContent className="pb-4 pt-2">
        <div className="space-y-1.5 pl-4">
          {module.submodules.map((submodule) => {
            const isActiveSubmodule = activeSubmoduleId === submodule.id;

            return (
              <Button
                key={submodule.id}
                variant={isActiveSubmodule ? 'default' : 'ghost'}
                className={`group w-full justify-between text-sm font-semibold tracking-tight transition-all duration-200 ${
                  isActiveSubmodule
                    ? 'bg-gradient-to-r from-primary via-accent-copper to-secondary text-primary-foreground shadow-[0_18px_32px_-18px_rgba(139,69,19,0.6)]'
                    : 'text-muted-foreground hover:bg-sidebar-accent/70 hover:text-foreground'
                }`}
                onClick={() => {
                  onModuleChange?.(module.id);
                  onSubmoduleChange?.(submodule.id);
                }}
              >
                <span>{submodule.label}</span>
                <ArrowUpRight
                  className={`h-4 w-4 transition-all duration-200 ${
                    isActiveSubmodule
                      ? 'opacity-100'
                      : '-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                  }`}
                />
              </Button>
            );
          })}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}

export function PetiumSidebar({
  activeModuleId,
  activeSubmoduleId,
  onModuleChange,
  onSubmoduleChange,
  collapsed = false
}: PetiumSidebarProps) {
  const [openCollapsedModule, setOpenCollapsedModule] = useState<string | null>(null);

  useEffect(() => {
    if (!collapsed) {
      setOpenCollapsedModule(null);
    }
  }, [collapsed]);

  const activeModule =
    eapModules.find((module) => module.id === activeModuleId) ?? eapModules[0];

  return (
    <div
      className={`h-screen bg-sidebar border-r border-sidebar-border flex flex-col transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-72'
      }`}
    >
      <div className="border-b border-sidebar-border px-5 py-6">
        <div className="flex items-center justify-center">
          {collapsed ? <PetiumLogo size="sm" variant="icon" /> : <PetiumLogo size="md" />}
        </div>
        {!collapsed && (
          <div className="mt-4 space-y-2 text-center">
            <span className="inline-flex items-center justify-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-primary shadow-sm">
              <Sparkles className="h-3 w-3" /> Petium Atlas
            </span>
            <p className="text-xs leading-snug text-muted-foreground">
              Navegação estruturada por módulos do PETIUM
            </p>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-6">
        {!collapsed ? (
          <Accordion type="single" value={activeModule.id}>
            {eapModules.map((module) => (
              <ModuleAccordion
                key={module.id}
                module={module}
                activeModuleId={activeModuleId}
                activeSubmoduleId={activeSubmoduleId}
                onModuleChange={onModuleChange}
                onSubmoduleChange={onSubmoduleChange}
              />
            ))}
          </Accordion>
        ) : (
          <nav className="flex flex-col items-center gap-4">
            {eapModules.map((module) => {
              const isActive = module.id === activeModuleId;

              return (
                <Popover
                  key={module.id}
                  open={openCollapsedModule === module.id}
                  onOpenChange={(open) =>
                    setOpenCollapsedModule(open ? module.id : null)
                  }
                >
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <PopoverTrigger asChild>
                        <Button
                          variant={isActive ? 'default' : 'ghost'}
                          size="icon"
                          className={`h-12 w-12 rounded-2xl shadow-sm transition-all duration-200 ${
                            isActive
                              ? 'bg-gradient-to-br from-primary via-accent-copper to-secondary text-primary-foreground shadow-[0_18px_30px_-18px_rgba(139,69,19,0.6)]'
                              : 'text-muted-foreground hover:bg-sidebar-accent/80 hover:text-foreground'
                          }`}
                          onClick={() => onModuleChange?.(module.id)}
                        >
                          <module.icon className="h-5 w-5" />
                        </Button>
                      </PopoverTrigger>
                    </TooltipTrigger>
                    <TooltipContent side="right" className="font-medium">
                      {module.label}
                    </TooltipContent>
                  </Tooltip>
                  <PopoverContent
                    side="right"
                    align="start"
                    className="w-72 space-y-4 rounded-2xl border border-primary/25 bg-background/95 p-4 shadow-[0_18px_40px_-22px_rgba(139,69,19,0.55)] backdrop-blur-sm"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-foreground">
                        {module.label}
                      </p>
                      <p className="text-xs leading-snug text-muted-foreground">
                        {module.description}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1">
                      {module.submodules.map((submodule) => {
                        const isActiveSubmodule = activeSubmoduleId === submodule.id;

                        return (
                          <Button
                            key={submodule.id}
                            variant={isActiveSubmodule ? 'default' : 'ghost'}
                            className={`group w-full justify-between text-sm font-semibold transition-all duration-200 ${
                              isActiveSubmodule
                                ? 'bg-gradient-to-r from-primary via-accent-copper to-secondary text-primary-foreground shadow-[0_18px_32px_-18px_rgba(139,69,19,0.6)]'
                                : 'text-muted-foreground hover:bg-sidebar-accent/70 hover:text-foreground'
                            }`}
                            onClick={() => {
                              onModuleChange?.(module.id);
                              onSubmoduleChange?.(submodule.id);
                              setOpenCollapsedModule(null);
                            }}
                          >
                            <span>{submodule.label}</span>
                            <ArrowUpRight
                              className={`h-4 w-4 transition-all duration-200 ${
                                isActiveSubmodule
                                  ? 'opacity-100'
                                  : '-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                              }`}
                            />
                          </Button>
                        );
                      })}
                    </div>
                  </PopoverContent>
                </Popover>
              );
            })}
          </nav>
        )}
      </div>

      {!collapsed && (
        <div className="border-t border-sidebar-border px-5 py-4 text-center text-xs text-muted-foreground">
          © 2024 PETIUM · Guia do EAP PETSOFT
        </div>
      )}
    </div>
  );
}
