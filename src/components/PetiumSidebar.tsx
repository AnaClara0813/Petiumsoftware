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
        className={`group rounded-3xl border px-6 py-6 text-left ${
          isActiveModule
            ? 'border-[#e4d8c4] bg-white text-[#2f281e] shadow-[0_10px_24px_rgba(0,0,0,0.05)]'
            : 'border-transparent bg-transparent text-[#5f5647] hover:border-[#e4d8c4] hover:bg-[#f7f1e4]'
        }`}
        onClick={() => onModuleChange?.(module.id)}
      >
        <div className="flex items-start gap-4">
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${
              isActiveModule
                ? 'border-[#c8a24e] bg-[#c8a24e] text-white'
                : 'border-[#e4d8c4] bg-white text-[#b59b69]'
            }`}
          >
            <module.icon className="h-5 w-5" />
          </span>
          <div className="space-y-2">
            <p className="text-sm font-semibold leading-snug tracking-tight text-[#2f281e]">
              {module.label}
            </p>
            <p className="text-xs leading-relaxed text-[#6b6254]">
              {module.description}
            </p>
          </div>
        </div>
      </AccordionTrigger>
      <AccordionContent className="pb-4 pt-3">
        <div className="space-y-6 pl-2">
          {module.submodules.map((submodule) => {
            const isActiveSubmodule = activeSubmoduleId === submodule.id;

            return (
              <Button
                key={submodule.id}
                variant="ghost"
                className={`flex w-full items-center justify-between rounded-2xl border px-5 py-4 text-sm font-semibold ${
                  isActiveSubmodule
                    ? 'border-[#e4d8c4] bg-white text-[#2f281e] shadow-[0_8px_20px_rgba(0,0,0,0.04)]'
                    : 'border-transparent text-[#5f5647] hover:border-[#e4d8c4] hover:bg-[#f7f1e4]'
                }`}
                onClick={() => {
                  onModuleChange?.(module.id);
                  onSubmoduleChange?.(submodule.id);
                }}
              >
                <span>{submodule.label}</span>
                <ArrowUpRight
                  className={`h-4 w-4 ${
                    isActiveSubmodule ? 'text-[#c8a24e]' : 'text-[#b59b69]'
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
      className={`flex h-screen flex-col border-r border-[#e4d8c4] bg-[#f1ede4] shadow-[0_0_20px_rgba(0,0,0,0.06)] transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-72'
      }`}
    >
      <div className="border-b border-[#e4d8c4] px-8 py-8">
        <div className="flex items-center justify-center">
          {collapsed ? <PetiumLogo size="sm" variant="icon" /> : <PetiumLogo size="md" />}
        </div>
        {!collapsed && (
          <div className="mt-6 space-y-3 text-center">
            <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[#c8a24e] bg-[#fff9f0] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#b59b69]">
              <Sparkles className="h-3 w-3" /> Petium Atlas
            </span>
            <p className="text-xs leading-relaxed text-[#6b6254]">
              Navegação estruturada por módulos do PETIUM.
            </p>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-8">
        {!collapsed ? (
          <Accordion type="single" value={activeModule.id} className="space-y-6">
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
          <nav className="flex flex-col items-center gap-4 py-6">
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
                          variant="ghost"
                          size="icon"
                          className={`h-12 w-12 rounded-2xl border ${
                            isActive
                              ? 'border-[#c8a24e] bg-[#c8a24e] text-white shadow-[0_8px_20px_rgba(0,0,0,0.05)]'
                              : 'border-[#e4d8c4] bg-white text-[#5f5647] hover:bg-[#f7f1e4]'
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
                    className="w-72 space-y-5 rounded-3xl border border-[#e4d8c4] bg-white p-6 shadow-[0_12px_32px_rgba(0,0,0,0.08)]"
                  >
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-[#2f281e]">{module.label}</p>
                      <p className="text-xs leading-relaxed text-[#6b6254]">{module.description}</p>
                    </div>
                    <div className="flex flex-col gap-4">
                      {module.submodules.map((submodule) => {
                        const isActiveSubmodule = activeSubmoduleId === submodule.id;

                        return (
                          <Button
                            key={submodule.id}
                            variant="ghost"
                            className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-sm font-semibold ${
                              isActiveSubmodule
                                ? 'border-[#e4d8c4] bg-white text-[#2f281e] shadow-[0_6px_18px_rgba(0,0,0,0.05)]'
                                : 'border-transparent text-[#5f5647] hover:border-[#e4d8c4] hover:bg-[#f7f1e4]'
                            }`}
                            onClick={() => {
                              onModuleChange?.(module.id);
                              onSubmoduleChange?.(submodule.id);
                              setOpenCollapsedModule(null);
                            }}
                          >
                            <span>{submodule.label}</span>
                            <ArrowUpRight
                              className={`h-4 w-4 ${
                                isActiveSubmodule ? 'text-[#c8a24e]' : 'text-[#b59b69]'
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
        <div className="border-t border-[#e4d8c4] px-8 py-6 text-center text-xs text-[#6b6254]">
          © 2024 PETIUM · Guia do EAP PETSOFT
        </div>
      )}
    </div>
  );
}
