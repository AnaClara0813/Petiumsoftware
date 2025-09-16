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
        className={`rounded-xl px-3 py-3 hover:no-underline ${
          isActiveModule ? 'bg-sidebar-accent/50 text-foreground' : 'text-foreground'
        }`}
        onClick={() => onModuleChange?.(module.id)}
      >
        <div className="flex items-start gap-3 text-left">
          <span
            className={`rounded-lg p-2 ${
              isActiveModule
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-muted text-muted-foreground'
            }`}
          >
            <module.icon className="h-5 w-5" />
          </span>
          <div className="space-y-1">
            <p className="text-sm font-semibold leading-tight">{module.label}</p>
            <p className="text-xs text-muted-foreground leading-snug">
              {module.description}
            </p>
          </div>
        </div>
      </AccordionTrigger>
      <AccordionContent className="pb-4 pt-2">
        <div className="space-y-1 pl-3">
          {module.submodules.map((submodule) => {
            const isActiveSubmodule = activeSubmoduleId === submodule.id;

            return (
              <Button
                key={submodule.id}
                variant={isActiveSubmodule ? 'default' : 'ghost'}
                className={`w-full justify-start text-sm font-medium ${
                  isActiveSubmodule
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-sidebar-accent/60'
                }`}
                onClick={() => {
                  onModuleChange?.(module.id);
                  onSubmoduleChange?.(submodule.id);
                }}
              >
                {submodule.label}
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
          <div className="mt-4 text-center space-y-1">
            <p className="text-sm font-semibold text-foreground">EAP PETSOFT</p>
            <p className="text-xs text-muted-foreground">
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
                          className={`h-12 w-12 rounded-xl ${
                            isActive
                              ? 'bg-primary text-primary-foreground shadow-sm'
                              : 'text-muted-foreground hover:bg-sidebar-accent/80'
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
                    className="w-72 space-y-4 p-4"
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
                            className={`w-full justify-start text-sm ${
                              isActiveSubmodule
                                ? 'bg-primary text-primary-foreground'
                                : 'text-muted-foreground hover:bg-muted/70'
                            }`}
                            onClick={() => {
                              onModuleChange?.(module.id);
                              onSubmoduleChange?.(submodule.id);
                              setOpenCollapsedModule(null);
                            }}
                          >
                            {submodule.label}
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
