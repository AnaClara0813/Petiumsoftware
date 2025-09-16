import React, { ReactNode, useState } from 'react';
import {
  TrendingUp,
  Calendar,
  PawPrint,
  DollarSign,
  Heart,
  Star,
  Trophy,
  Clock,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  UserPlus,
  Upload
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { PetiumMascot } from './PetiumMascot';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { cn } from './ui/utils';

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: React.ElementType;
  description?: string;
}

function MetricCard({ title, value, change, trend, icon: Icon, description }: MetricCardProps) {
  return (
    <Card className="petium-card flex h-full flex-col gap-4 border border-[#e2c48533] transition-shadow duration-300 hover:shadow-xl">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-0">
        <CardTitle className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className="h-5 w-5 text-[#d6a040]" />
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-between gap-4 pt-0">
        <div className="flex flex-col gap-3">
          <div className="text-3xl font-semibold text-foreground">{value}</div>
          <div className="flex items-center gap-2 text-sm">
            {trend === 'up' ? (
              <ArrowUp className="h-4 w-4 text-green-500" />
            ) : (
              <ArrowDown className="h-4 w-4 text-red-500" />
            )}
            <span
              className={cn(
                'text-sm font-semibold',
                trend === 'up' ? 'text-green-600' : 'text-red-600'
              )}
            >
              {change}
            </span>
            <span className="text-sm text-muted-foreground">vs mês anterior</span>
          </div>
        </div>
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}

interface QuickActionProps {
  icon: React.ElementType;
  label: string;
  count?: number;
  onClick: () => void;
  variant?: 'default' | 'urgent' | 'featured';
  className?: string;
}

function QuickAction({ icon: Icon, label, count, onClick, variant = 'default', className }: QuickActionProps) {
  return (
    <Button
      variant="ghost"
      className={cn(
        'petium-quick-action relative flex min-h-[104px] w-full items-center justify-start gap-4 px-5 py-5 text-left text-sm font-semibold transition-all duration-200',
        variant === 'urgent' && 'petium-quick-action--urgent',
        variant === 'featured' && 'petium-quick-action--featured',
        className
      )}
      onClick={onClick}
    >
      <span
        className={cn(
          'petium-quick-icon',
          variant === 'urgent' && 'petium-quick-icon--urgent',
          variant === 'featured' && 'petium-quick-icon--featured'
        )}
      >
        <Icon className="h-5 w-5" />
      </span>
      <span className="text-sm font-semibold leading-tight text-foreground">{label}</span>
      {count && (
        <Badge
          variant={variant === 'urgent' ? 'destructive' : 'secondary'}
          className={cn(
            'absolute right-4 top-4 rounded-full px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] shadow-sm',
            variant === 'urgent'
              ? 'bg-destructive text-white'
              : 'bg-secondary text-secondary-foreground'
          )}
        >
          {count}
        </Badge>
      )}
    </Button>
  );
}

interface DashboardSectionProps {
  eyebrow: string;
  title: string;
  description?: string;
  icon?: React.ElementType;
  children: ReactNode;
}

function DashboardSection({ eyebrow, title, description, icon: Icon, children }: DashboardSectionProps) {
  return (
    <section className="petium-section">
      <div className="space-y-4">
        <span className="petium-eyebrow">{eyebrow}</span>
        <div className="flex items-center gap-3">
          {Icon && <Icon className="h-5 w-5 text-[#d6a040]" />}
          <h2 className="font-heading text-2xl font-semibold text-foreground">{title}</h2>
        </div>
        {description && (
          <p className="max-w-2xl text-sm text-muted-foreground">{description}</p>
        )}
        <div className="petium-divider" />
      </div>
      <div className="mt-8">{children}</div>
    </section>
  );
}

export function PetiumDashboard() {
  const [mascotMessage, setMascotMessage] = useState("Olá! Bem-vindo ao PETIUM! 🐾");
  const [mascotMood, setMascotMood] = useState<'happy' | 'excited' | 'celebration'>('happy');

  const metrics = [
    {
      title: "Receita do Mês",
      value: "R$ 45.680",
      change: "+12.5%",
      trend: "up" as const,
      icon: DollarSign,
      description: "Meta: R$ 50.000"
    },
    {
      title: "Agendamentos Hoje",
      value: "23",
      change: "+8.3%", 
      trend: "up" as const,
      icon: Calendar,
      description: "15 realizados, 8 pendentes"
    },
    {
      title: "Pets Atendidos",
      value: "142",
      change: "+15.2%",
      trend: "up" as const,
      icon: PawPrint,
      description: "Este mês"
    },
    {
      title: "Satisfação",
      value: "4.9",
      change: "+0.2",
      trend: "up" as const,
      icon: Star,
      description: "Avaliação média dos clientes"
    }
  ];

  const recentAppointments = [
    { pet: "Luna", owner: "Maria Silva", service: "Banho e Tosa", time: "09:00", status: "em-andamento" },
    { pet: "Max", owner: "João Santos", service: "Consulta Veterinária", time: "10:30", status: "aguardando" },
    { pet: "Bella", owner: "Ana Costa", service: "Hidratação", time: "11:00", status: "aguardando" },
    { pet: "Thor", owner: "Carlos Pereira", service: "Corte de Unhas", time: "14:00", status: "agendado" }
  ];

  const achievements = [
    { title: "Meta Mensal", progress: 91, description: "Quase lá! Faltam apenas R$ 4.320" },
    { title: "Satisfação", progress: 98, description: "Excelente! Clientes muito satisfeitos" },
    { title: "Novos Clientes", progress: 75, description: "15 novos clientes este mês" }
  ];

  return (
    <div className="space-y-12">
      <section className="petium-section flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-4">
          <span className="petium-eyebrow">QUALIDADE GARANTIDA</span>
          <div className="space-y-3">
            <h1 className="font-heading text-3xl font-bold text-foreground">
              Dashboard PETIUM
            </h1>
            <div className="petium-divider" />
          </div>
          <p className="max-w-xl text-[15px] text-muted-foreground">
            Gerencie seu petshop com inteligência, carinho e um olhar premium para cada detalhe.
          </p>
        </div>
        <div className="flex items-center justify-center">
          <PetiumMascot
            size="lg"
            mood={mascotMood}
            message={mascotMessage}
            showBubble={true}
            customizations={{ name: "Rex", bandanaColor: "#8b4513" }}
          />
        </div>
      </section>

      <DashboardSection
        eyebrow="HIGHLIGHTS OPERACIONAIS"
        title="Panorama do seu petshop"
        description="Indicadores essenciais que mostram como sua operação está performando neste mês."
        icon={TrendingUp}
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <MetricCard key={metric.title} {...metric} />
          ))}
        </div>
      </DashboardSection>

      <DashboardSection
        eyebrow="AÇÕES RÁPIDAS"
        title="Comece pelo que importa agora"
        description="Selecione uma ação prioritária para acelerar o atendimento e encantar clientes."
        icon={Heart}
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <QuickAction
            icon={UserPlus}
            label="Cadastrar novo cliente"
            onClick={() => {
              setMascotMessage("Vamos dar as boas-vindas a um novo cliente!");
              setMascotMood('happy');
            }}
            variant="featured"
            className="sm:col-span-2 xl:col-span-3"
          />
          <QuickAction
            icon={Calendar}
            label="Novo agendamento"
            onClick={() => setMascotMessage("Vamos agendar um novo serviço!")}
          />
          <QuickAction
            icon={PawPrint}
            label="Cadastrar pet"
            onClick={() => setMascotMessage("Que legal! Um novo amiguinho!")}
          />
          <QuickAction
            icon={Upload}
            label="Importar planilha"
            onClick={() => setMascotMessage("Importe dados sem complicação!")}
          />
          <QuickAction
            icon={Clock}
            label="Urgências"
            count={3}
            variant="urgent"
            onClick={() => {
              setMascotMessage("Atenção! Temos urgências para atender!");
              setMascotMood('excited');
            }}
          />
          <QuickAction
            icon={TrendingUp}
            label="Ver relatórios"
            onClick={() => setMascotMessage("Vamos analisar os números!")}
          />
          <QuickAction
            icon={Trophy}
            label="Celebrar conquistas"
            count={2}
            onClick={() => {
              setMascotMessage("Parabéns! Novas conquistas desbloqueadas!");
              setMascotMood('celebration');
            }}
          />
        </div>
      </DashboardSection>

      <DashboardSection
        eyebrow="ROTINA DO DIA"
        title="Agenda e metas em andamento"
        description="Monitore compromissos e acompanhe os resultados que mantêm a excelência do atendimento."
        icon={Calendar}
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card className="petium-card flex flex-col gap-4 border border-[#e2c48533]">
            <CardHeader className="space-y-4 pb-0">
              <div className="space-y-3">
                <span className="petium-eyebrow text-[0.7rem]">AGENDA DO DIA</span>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-[#d6a040]" />
                    <CardTitle className="text-xl font-semibold text-foreground">
                      Agenda de hoje
                    </CardTitle>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-9 rounded-full border border-transparent px-3 py-1 text-xs font-semibold text-muted-foreground hover:border-[#d6a04066] hover:bg-[#f5ecdd] hover:text-foreground dark:hover:bg-[#3a3229]"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="petium-divider" />
              <CardDescription className="text-sm text-muted-foreground">
                {recentAppointments.length} agendamentos para hoje
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-0">
              {recentAppointments.map((appointment, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 rounded-xl border border-[#e2c48533] bg-white/90 p-4 shadow-sm transition-all hover:border-[#d6a04080] hover:bg-[#f8f1e4] dark:border-[#d4af3740] dark:bg-[#2f2922] dark:hover:bg-[#3a3229]"
                >
                  <Avatar>
                    <AvatarImage src={`https://images.unsplash.com/photo-1517849845537-4d257902454a?w=40&h=40&fit=crop&crop=face`} />
                    <AvatarFallback>{appointment.pet[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-foreground">{appointment.pet}</span>
                      <Badge
                        variant={
                          appointment.status === 'em-andamento'
                            ? 'default'
                            : appointment.status === 'aguardando'
                              ? 'secondary'
                              : 'outline'
                        }
                        className="rounded-full px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em]"
                      >
                        {appointment.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{appointment.owner}</p>
                    <p className="text-xs text-muted-foreground">{appointment.service}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-foreground">{appointment.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="petium-card flex flex-col gap-4 border border-[#e2c48533]">
            <CardHeader className="space-y-4 pb-0">
              <div className="space-y-3">
                <span className="petium-eyebrow text-[0.7rem]">QUALIDADE EM FOCO</span>
                <div className="flex items-center gap-3">
                  <Trophy className="h-5 w-5 text-[#d6a040]" />
                  <CardTitle className="text-xl font-semibold text-foreground">
                    Conquistas & metas
                  </CardTitle>
                </div>
              </div>
              <div className="petium-divider" />
              <CardDescription className="text-sm text-muted-foreground">
                Acompanhe seu progresso e celebre suas vitórias!
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5 pt-0">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-[#e2c48533] bg-white/90 p-5 shadow-sm dark:border-[#d4af3740] dark:bg-[#2f2922]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-foreground">{achievement.title}</span>
                    <span className="text-sm font-semibold text-[#d6a040]">{achievement.progress}%</span>
                  </div>
                  <Progress value={achievement.progress} className="mt-3 h-2" />
                  <p className="mt-2 text-xs text-muted-foreground">{achievement.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </DashboardSection>
    </div>
  );
}
