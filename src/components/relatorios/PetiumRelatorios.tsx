import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  PawPrint, 
  DollarSign,
  Calendar,
  Download,
  Filter,
  FileText,
  Target,
  Clock,
  Star
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';

const salesData = [
  { name: 'Jan', vendas: 18500, atendimentos: 145, clientes: 52 },
  { name: 'Fev', vendas: 22000, atendimentos: 167, clientes: 48 },
  { name: 'Mar', vendas: 25500, atendimentos: 189, clientes: 61 },
  { name: 'Abr', vendas: 28000, atendimentos: 201, clientes: 54 },
  { name: 'Mai', vendas: 32000, atendimentos: 234, clientes: 67 }
];

const serviceData = [
  { service: 'Banho e Tosa', quantidade: 89, receita: 7120, avg: 80 },
  { service: 'Banho', quantidade: 156, receita: 7020, avg: 45 },
  { service: 'Consulta Veterinária', quantidade: 34, receita: 4080, avg: 120 },
  { service: 'Tosa', quantidade: 67, receita: 4020, avg: 60 },
  { service: 'Vacinação', quantidade: 28, receita: 2240, avg: 80 }
];

const clientPerformance = [
  { name: 'Maria Silva', visits: 12, spending: 960, lastVisit: '2024-05-18', pets: 2 },
  { name: 'João Santos', visits: 8, spending: 640, lastVisit: '2024-05-17', pets: 1 },
  { name: 'Ana Costa', visits: 6, spending: 480, lastVisit: '2024-05-15', pets: 1 },
  { name: 'Carlos Oliveira', visits: 15, spending: 1200, lastVisit: '2024-05-12', pets: 3 },
  { name: 'Fernanda Lima', visits: 5, spending: 400, lastVisit: '2024-05-10', pets: 1 }
];

const employeePerformance = [
  { name: 'Ana Tosadora', services: 89, revenue: 6230, rating: 4.9, speciality: 'Banho e Tosa' },
  { name: 'Dr. Carlos Vet', services: 34, revenue: 4080, rating: 4.8, speciality: 'Veterinária' },
  { name: 'Maria Tosadora', services: 56, revenue: 3920, rating: 4.7, speciality: 'Banho' },
  { name: 'Dra. Patricia Vet', services: 28, revenue: 2240, rating: 4.6, speciality: 'Vacinação' }
];

const weeklyData = [
  { day: 'Seg', appointments: 8, revenue: 640 },
  { day: 'Ter', appointments: 12, revenue: 960 },
  { day: 'Qua', appointments: 15, revenue: 1200 },
  { day: 'Qui', appointments: 10, revenue: 800 },
  { day: 'Sex', appointments: 18, revenue: 1440 },
  { day: 'Sáb', appointments: 22, revenue: 1760 },
  { day: 'Dom', appointments: 14, revenue: 1120 }
];

const topClients = [
  { name: 'Carlos Oliveira', spending: 1200, color: '#8b4513' },
  { name: 'Maria Silva', spending: 960, color: '#cd7f32' },
  { name: 'João Santos', spending: 640, color: '#d4af37' },
  { name: 'Ana Costa', spending: 480, color: '#ff8c69' },
  { name: 'Outros', spending: 2720, color: '#dda0dd' }
];

export function PetiumRelatorios() {
  const [dateRange, setDateRange] = useState('30dias');
  const [reportType, setReportType] = useState('vendas');
  const [employeeFilter, setEmployeeFilter] = useState('todos');

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const totalVendas = salesData.reduce((sum, data) => sum + data.vendas, 0);
  const totalAtendimentos = salesData.reduce((sum, data) => sum + data.atendimentos, 0);
  const totalClientes = salesData.reduce((sum, data) => sum + data.clientes, 0);
  const ticketMedio = totalVendas / totalAtendimentos;

  const generateReport = () => {
    console.log('Gerando relatório:', { dateRange, reportType, employeeFilter });
    // Simular download do relatório
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Relatórios</h1>
          <p className="text-muted-foreground">Análises e insights para o seu negócio</p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" onClick={generateReport}>
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
          <Button variant="outline">
            <FileText className="h-4 w-4 mr-2" />
            PDF
          </Button>
        </div>
      </div>

      {/* Filtros */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex gap-2">
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7dias">7 dias</SelectItem>
                  <SelectItem value="30dias">30 dias</SelectItem>
                  <SelectItem value="90dias">90 dias</SelectItem>
                  <SelectItem value="6meses">6 meses</SelectItem>
                  <SelectItem value="1ano">1 ano</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="vendas">Vendas</SelectItem>
                  <SelectItem value="servicos">Serviços</SelectItem>
                  <SelectItem value="clientes">Clientes</SelectItem>
                  <SelectItem value="funcionarios">Funcionários</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={employeeFilter} onValueChange={setEmployeeFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  <SelectItem value="ana">Ana Tosadora</SelectItem>
                  <SelectItem value="carlos">Dr. Carlos</SelectItem>
                  <SelectItem value="maria">Maria Tosadora</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex gap-2">
              <Input type="date" className="w-[140px]" />
              <span className="self-center text-muted-foreground">até</span>
              <Input type="date" className="w-[140px]" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* KPIs Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Faturamento Total</p>
                <p className="text-2xl font-bold">{formatCurrency(totalVendas)}</p>
                <p className="text-xs text-green-600 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +15% vs período anterior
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
                <p className="text-sm font-medium text-muted-foreground">Total de Atendimentos</p>
                <p className="text-2xl font-bold">{totalAtendimentos}</p>
                <p className="text-xs text-green-600 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +8% vs período anterior
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Ticket Médio</p>
                <p className="text-2xl font-bold">{formatCurrency(ticketMedio)}</p>
                <p className="text-xs text-green-600 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +6% vs período anterior
                </p>
              </div>
              <Target className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Novos Clientes</p>
                <p className="text-2xl font-bold">{totalClientes}</p>
                <p className="text-xs text-green-600 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +12% vs período anterior
                </p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList>
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="services">Serviços</TabsTrigger>
          <TabsTrigger value="clients">Clientes</TabsTrigger>
          <TabsTrigger value="employees">Funcionários</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-6">
          {/* Gráfico Principal */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Evolução das Vendas</CardTitle>
                <CardDescription>Faturamento e atendimentos por mês</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip formatter={(value, name) => 
                      name === 'vendas' ? formatCurrency(Number(value)) : value
                    } />
                    <Area type="monotone" dataKey="vendas" stackId="1" stroke="#8b4513" fill="#8b4513" fillOpacity={0.6} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Semanal</CardTitle>
                <CardDescription>Atendimentos por dia da semana</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="appointments" fill="#cd7f32" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Top Clientes */}
          <Card>
            <CardHeader>
              <CardTitle>Top 5 Clientes</CardTitle>
              <CardDescription>Maiores faturamentos por cliente</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  {topClients.slice(0, 4).map((client, index) => (
                    <div key={client.name} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                             style={{ backgroundColor: client.color }}>
                          {index + 1}
                        </div>
                        <span className="font-medium">{client.name}</span>
                      </div>
                      <span className="font-bold">{formatCurrency(client.spending)}</span>
                    </div>
                  ))}
                </div>
                
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={topClients}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="spending"
                      label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                    >
                      {topClients.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="services" className="space-y-6">
          {/* Análise de Serviços */}
          <Card>
            <CardHeader>
              <CardTitle>Performance por Serviço</CardTitle>
              <CardDescription>Quantidade, receita e ticket médio por serviço</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {serviceData.map((service, index) => (
                  <div key={service.service} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">{service.service}</h4>
                      <Badge variant="outline">{service.quantidade} atendimentos</Badge>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Receita Total</p>
                        <p className="font-bold text-lg">{formatCurrency(service.receita)}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Ticket Médio</p>
                        <p className="font-bold text-lg">{formatCurrency(service.avg)}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Participação</p>
                        <p className="font-bold text-lg">
                          {((service.receita / serviceData.reduce((sum, s) => sum + s.receita, 0)) * 100).toFixed(1)}%
                        </p>
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <Progress 
                        value={(service.receita / Math.max(...serviceData.map(s => s.receita))) * 100} 
                        className="h-2"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Gráfico de Serviços */}
          <Card>
            <CardHeader>
              <CardTitle>Distribuição por Serviço</CardTitle>
              <CardDescription>Receita por tipo de serviço</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={serviceData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="service" type="category" width={150} />
                  <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                  <Bar dataKey="receita" fill="#8b4513" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="clients" className="space-y-6">
          {/* Análise de Clientes */}
          <Card>
            <CardHeader>
              <CardTitle>Ranking de Clientes</CardTitle>
              <CardDescription>Clientes com maior frequência e gasto</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {clientPerformance.map((client, index) => (
                  <div key={client.name} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="font-semibold">{client.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {client.pets} pets • Última visita: {new Date(client.lastVisit).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{formatCurrency(client.spending)}</p>
                      <p className="text-sm text-muted-foreground">{client.visits} visitas</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Métricas de Cliente */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Clientes Ativos</p>
                  <p className="text-2xl font-bold">247</p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Taxa de Retenção</p>
                  <p className="text-2xl font-bold">87%</p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Frequência Média</p>
                  <p className="text-2xl font-bold">21 dias</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="employees" className="space-y-6">
          {/* Performance dos Funcionários */}
          <Card>
            <CardHeader>
              <CardTitle>Performance da Equipe</CardTitle>
              <CardDescription>Produtividade e avaliação dos funcionários</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {employeePerformance.map((employee, index) => (
                  <div key={employee.name} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center font-bold">
                          {employee.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <h4 className="font-semibold">{employee.name}</h4>
                          <p className="text-sm text-muted-foreground">{employee.speciality}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="font-medium">{employee.rating}</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Atendimentos</p>
                        <p className="font-bold text-lg">{employee.services}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Receita Gerada</p>
                        <p className="font-bold text-lg">{formatCurrency(employee.revenue)}</p>
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <Progress 
                        value={(employee.revenue / Math.max(...employeePerformance.map(e => e.revenue))) * 100} 
                        className="h-2"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Gráfico de Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Receita por Funcionário</CardTitle>
              <CardDescription>Comparativo de performance da equipe</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={employeePerformance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                  <Bar dataKey="revenue" fill="#8b4513" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}