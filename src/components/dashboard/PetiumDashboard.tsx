import React from 'react';
import { 
  Calendar, 
  Users, 
  PawPrint, 
  DollarSign, 
  TrendingUp, 
  TrendingDown,
  Clock,
  AlertTriangle,
  Plus,
  Filter
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const salesData = [
  { name: 'Seg', vendas: 1200, atendimentos: 8 },
  { name: 'Ter', vendas: 1500, atendimentos: 12 },
  { name: 'Qua', vendas: 1800, atendimentos: 15 },
  { name: 'Qui', vendas: 1300, atendimentos: 10 },
  { name: 'Sex', vendas: 2100, atendimentos: 18 },
  { name: 'Sáb', vendas: 2400, atendimentos: 22 },
  { name: 'Dom', vendas: 1600, atendimentos: 14 }
];

const monthlyData = [
  { name: 'Jan', receita: 12000, despesas: 8000 },
  { name: 'Fev', receita: 14000, despesas: 8500 },
  { name: 'Mar', receita: 16000, despesas: 9000 },
  { name: 'Abr', receita: 18000, despesas: 9500 },
  { name: 'Mai', receita: 20000, despesas: 10000 }
];

const nextAppointments = [
  { id: 1, time: '09:00', pet: 'Buddy', owner: 'Maria Silva', service: 'Banho e Tosa', status: 'confirmado' },
  { id: 2, time: '10:30', pet: 'Luna', owner: 'João Santos', service: 'Consulta Veterinária', status: 'pendente' },
  { id: 3, time: '14:00', pet: 'Max', owner: 'Ana Costa', service: 'Banho', status: 'confirmado' },
  { id: 4, time: '15:30', pet: 'Bella', owner: 'Carlos Oliveira', service: 'Tosa', status: 'confirmado' },
  { id: 5, time: '16:00', pet: 'Thor', owner: 'Fernanda Lima', service: 'Banho e Tosa', status: 'pendente' }
];

const alerts = [
  { id: 1, type: 'warning', message: 'Estoque baixo: Shampoo Premium (3 unidades)', priority: 'high' },
  { id: 2, type: 'info', message: '5 clientes com aniversário esta semana', priority: 'medium' },
  { id: 3, type: 'warning', message: '2 clientes com pagamento em atraso', priority: 'high' },
  { id: 4, type: 'info', message: 'Próxima entrega de ração: Amanhã às 14h', priority: 'low' }
];

export function PetiumDashboard() {
  const today = new Date().toLocaleDateString('pt-BR', { 
    weekday: 'long', 
    day: 'numeric',
    month: 'long' 
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground capitalize">{today}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filtros
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Novo Agendamento
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Agendamentos Hoje</p>
                <p className="text-2xl font-bold">12</p>
                <p className="text-xs text-green-600 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +8% vs ontem
                </p>
              </div>
              <Calendar className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Faturamento Hoje</p>
                <p className="text-2xl font-bold">R$ 1.840</p>
                <p className="text-xs text-green-600 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +15% vs ontem
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Clientes Ativos</p>
                <p className="text-2xl font-bold">247</p>
                <p className="text-xs text-green-600 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +3 novos
                </p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pets Cadastrados</p>
                <p className="text-2xl font-bold">384</p>
                <p className="text-xs text-green-600 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +5 novos
                </p>
              </div>
              <PawPrint className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Próximos Agendamentos */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Próximos Agendamentos</CardTitle>
                <CardDescription>Agendamentos para hoje</CardDescription>
              </div>
              <Button variant="outline" size="sm">Ver todos</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {nextAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{appointment.time}</span>
                    </div>
                    <div>
                      <p className="font-medium">{appointment.pet}</p>
                      <p className="text-sm text-muted-foreground">{appointment.owner}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{appointment.service}</p>
                    <Badge variant={appointment.status === 'confirmado' ? 'default' : 'secondary'}>
                      {appointment.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Alertas */}
        <Card>
          <CardHeader>
            <CardTitle>Alertas</CardTitle>
            <CardDescription>Requer atenção</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div key={alert.id} className="flex items-start gap-3 p-3 border rounded-lg">
                  <AlertTriangle className={`h-4 w-4 mt-0.5 ${
                    alert.priority === 'high' ? 'text-red-500' : 
                    alert.priority === 'medium' ? 'text-yellow-500' : 'text-blue-500'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm">{alert.message}</p>
                    <Badge variant="outline" className="text-xs mt-1">
                      {alert.priority === 'high' ? 'Urgente' : 
                       alert.priority === 'medium' ? 'Médio' : 'Baixo'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vendas da Semana */}
        <Card>
          <CardHeader>
            <CardTitle>Vendas da Semana</CardTitle>
            <CardDescription>Faturamento por dia</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="vendas" fill="#8b4513" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Receita vs Despesas */}
        <Card>
          <CardHeader>
            <CardTitle>Receita vs Despesas</CardTitle>
            <CardDescription>Últimos 5 meses</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="receita" stroke="#8b4513" strokeWidth={2} />
                <Line type="monotone" dataKey="despesas" stroke="#cd7f32" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Metas do Mês */}
      <Card>
        <CardHeader>
          <CardTitle>Metas do Mês - Maio 2024</CardTitle>
          <CardDescription>Progresso das metas estabelecidas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Faturamento</span>
                <span className="text-sm text-muted-foreground">R$ 18.500 / R$ 25.000</span>
              </div>
              <Progress value={74} className="h-2" />
              <p className="text-xs text-muted-foreground">74% da meta</p>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Novos Clientes</span>
                <span className="text-sm text-muted-foreground">12 / 20</span>
              </div>
              <Progress value={60} className="h-2" />
              <p className="text-xs text-muted-foreground">60% da meta</p>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Atendimentos</span>
                <span className="text-sm text-muted-foreground">156 / 200</span>
              </div>
              <Progress value={78} className="h-2" />
              <p className="text-xs text-muted-foreground">78% da meta</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}