import React from 'react';
import { 
  Home, 
  Calendar, 
  Users, 
  PawPrint, 
  BarChart3, 
  Settings, 
  Package, 
  MessageSquare,
  UserCog,
  HelpCircle,
  DollarSign,
  ClipboardCheck
} from 'lucide-react';
import { PetiumLogo } from './PetiumLogo';
import { Button } from './ui/button';
import { Separator } from './ui/separator';

interface PetiumSidebarProps {
  activeSection?: string;
  onSectionChange?: (section: string) => void;
  collapsed?: boolean;
}

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'agenda', label: 'Agenda', icon: Calendar },
  { id: 'clientes', label: 'Clientes', icon: Users },
  { id: 'pets', label: 'Pets', icon: PawPrint },
  { id: 'servicos', label: 'Serviços', icon: ClipboardCheck },
  { id: 'estoque', label: 'Estoque', icon: Package },
  { id: 'financeiro', label: 'Financeiro', icon: DollarSign },
];

const analyticsItems = [
  { id: 'relatorios', label: 'Relatórios', icon: BarChart3 },
];

const systemItems = [
  { id: 'comunicacao', label: 'Comunicação', icon: MessageSquare },
  { id: 'usuarios', label: 'Usuários', icon: UserCog },
  { id: 'configuracoes', label: 'Configurações', icon: Settings },
  { id: 'ajuda', label: 'Ajuda', icon: HelpCircle },
];

export function PetiumSidebar({ activeSection = 'dashboard', onSectionChange, collapsed = false }: PetiumSidebarProps) {
  return (
    <div className={`h-screen bg-sidebar border-r border-sidebar-border flex flex-col transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}>
      {/* Header */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center">
          {!collapsed && <PetiumLogo size="md" />}
          {collapsed && <PetiumLogo size="sm" variant="icon" />}
        </div>
        
        {!collapsed && (
          <div className="mt-4 text-center">
            <p className="text-sm text-muted-foreground">Pet Care Premium</p>
            <p className="text-xs text-muted-foreground">Sistema de Gestão</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Main Navigation */}
        <div>
          {!collapsed && (
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-3">
              Principal
            </h3>
          )}
          <nav className="space-y-1">
            {navigationItems.map((item) => (
              <Button
                key={item.id}
                variant={activeSection === item.id ? "default" : "ghost"}
                className={`w-full justify-start gap-3 h-11 ${
                  activeSection === item.id 
                    ? 'bg-primary text-primary-foreground' 
                    : 'hover:bg-sidebar-accent'
                } ${collapsed ? 'px-2' : 'px-3'}`}
                onClick={() => onSectionChange?.(item.id)}
              >
                <item.icon className="w-5 h-5" />
                {!collapsed && (
                  <span className="flex-1 text-left">{item.label}</span>
                )}
              </Button>
            ))}
          </nav>
        </div>

        <Separator className="bg-sidebar-border" />

        {/* Analytics */}
        <div>
          {!collapsed && (
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-3">
              Análises
            </h3>
          )}
          <nav className="space-y-1">
            {analyticsItems.map((item) => (
              <Button
                key={item.id}
                variant={activeSection === item.id ? "default" : "ghost"}
                className={`w-full justify-start gap-3 h-11 ${
                  activeSection === item.id 
                    ? 'bg-primary text-primary-foreground' 
                    : 'hover:bg-sidebar-accent'
                } ${collapsed ? 'px-2' : 'px-3'}`}
                onClick={() => onSectionChange?.(item.id)}
              >
                <item.icon className="w-5 h-5" />
                {!collapsed && (
                  <span className="flex-1 text-left">{item.label}</span>
                )}
              </Button>
            ))}
          </nav>
        </div>

        <Separator className="bg-sidebar-border" />

        {/* System */}
        <div>
          {!collapsed && (
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-3">
              Sistema
            </h3>
          )}
          <nav className="space-y-1">
            {systemItems.map((item) => (
              <Button
                key={item.id}
                variant={activeSection === item.id ? "default" : "ghost"}
                className={`w-full justify-start gap-3 h-11 ${
                  activeSection === item.id 
                    ? 'bg-primary text-primary-foreground' 
                    : 'hover:bg-sidebar-accent'
                } ${collapsed ? 'px-2' : 'px-3'}`}
                onClick={() => onSectionChange?.(item.id)}
              >
                <item.icon className="w-5 h-5" />
                {!collapsed && (
                  <span className="flex-1 text-left">{item.label}</span>
                )}
              </Button>
            ))}
          </nav>
        </div>
      </div>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t border-sidebar-border">
          <div className="text-center">
            <p className="text-xs text-muted-foreground">
              © 2024 PETIUM
            </p>
            <p className="text-xs text-muted-foreground">
              Sistema Premium
            </p>
          </div>
        </div>
      )}
    </div>
  );
}