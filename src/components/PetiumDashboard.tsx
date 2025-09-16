import React, { useState } from 'react';
import { 
  TrendingUp, 
  Calendar, 
  PawPrint, 
  DollarSign, 
  Users, 
  Heart,
  Star,
  Trophy,
  Clock,
  ArrowUp,
  ArrowDown,
  MoreHorizontal
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { PetiumMascot } from './PetiumMascot';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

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
    <Card className="petium-card hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-semibold text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className="h-5 w-5 text-primary" />
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="text-2xl font-bold text-foreground">{value}</div>
          <div className="flex items-center gap-2">
            {trend === 'up' ? (
              <ArrowUp className="h-4 w-4 text-green-500" />
            ) : (
              <ArrowDown className="h-4 w-4 text-red-500" />
            )}
            <span className={`text-sm font-medium ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
              {change}
            </span>
            <span className="text-sm text-muted-foreground">vs mês anterior</span>
          </div>
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

interface QuickActionProps {
  icon: React.ElementType;
  label: string;
  count?: number;
  onClick: () => void;
  variant?: 'default' | 'urgent';
}

function QuickAction({ icon: Icon, label, count, onClick, variant = 'default' }: QuickActionProps) {
  return (
    <Button
      variant="outline"
      className={`h-20 flex-col gap-2 relative petium-card hover:bg-accent/50 ${
        variant === 'urgent' ? 'border-pet-warm bg-pet-warm/5' : ''
      }`}
      onClick={onClick}
    >
      <Icon className={`h-6 w-6 ${variant === 'urgent' ? 'text-pet-warm' : 'text-primary'}`} />
      <span className="text-xs font-medium">{label}</span>
      {count && (
        <Badge 
          variant={variant === 'urgent' ? 'destructive' : 'default'} 
          className="absolute -top-1 -right-1 text-xs"
        >
          {count}
        </Badge>
      )}
    </Button>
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
    <div className="space-y-8">
      {/* Header with Welcome */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold text-foreground">
            Dashboard PETIUM
          </h1>
          <p className="text-muted-foreground mt-1">
            Gerencie seu petshop com inteligência e carinho
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <PetiumMascot 
            size="lg"
            mood={mascotMood}
            message={mascotMessage}
            showBubble={true}
            customizations={{ name: "Rex", bandanaColor: "#8b4513" }}
          />
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {metrics.map((metric) => (
          <MetricCard key={metric.title} {...metric} />
        ))}
      </div>

      {/* Quick Actions */}
      <Card className="petium-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary" />
            Ações Rápidas
          </CardTitle>
          <CardDescription>
            Acesse rapidamente as funções mais utilizadas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <QuickAction 
              icon={Calendar} 
              label="Novo Agendamento" 
              onClick={() => setMascotMessage("Vamos agendar um novo serviço!")}
            />
            <QuickAction 
              icon={PawPrint} 
              label="Cadastrar Pet" 
              onClick={() => setMascotMessage("Que legal! Um novo amiguinho!")}
            />
            <QuickAction 
              icon={Users} 
              label="Novo Cliente" 
              onClick={() => setMascotMessage("Bem-vindo à família PETIUM!")}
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
              label="Relatórios" 
              onClick={() => setMascotMessage("Vamos analisar os números!")}
            />
            <QuickAction 
              icon={Trophy} 
              label="Conquistas" 
              count={2}
              onClick={() => {
                setMascotMessage("Parabéns! Novas conquistas desbloqueadas!");
                setMascotMood('celebration');
              }}
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Appointments */}
        <Card className="petium-card">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Agenda de Hoje
              </span>
              <Button variant="ghost" size="sm">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </CardTitle>
            <CardDescription>
              {recentAppointments.length} agendamentos para hoje
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentAppointments.map((appointment, index) => (
              <div key={index} className="flex items-center gap-4 p-3 rounded-lg hover:bg-accent/50 transition-colors">
                <Avatar>
                  <AvatarImage src={`https://images.unsplash.com/photo-1517849845537-4d257902454a?w=40&h=40&fit=crop&crop=face`} />
                  <AvatarFallback>{appointment.pet[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{appointment.pet}</span>
                    <Badge 
                      variant={
                        appointment.status === 'em-andamento' ? 'default' :
                        appointment.status === 'aguardando' ? 'secondary' : 'outline'
                      }
                      className="text-xs"
                    >
                      {appointment.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{appointment.owner}</p>
                  <p className="text-xs text-muted-foreground">{appointment.service}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{appointment.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Achievements & Progress */}
        <Card className="petium-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-secondary" />
              Conquistas & Metas
            </CardTitle>
            <CardDescription>
              Acompanhe seu progresso e celebre suas vitórias!
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{achievement.title}</span>
                  <span className="text-sm font-semibold text-primary">{achievement.progress}%</span>
                </div>
                <Progress value={achievement.progress} className="h-2" />
                <p className="text-xs text-muted-foreground">{achievement.description}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}