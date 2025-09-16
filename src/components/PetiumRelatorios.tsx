import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Download, 
  Calendar,
  DollarSign,
  Users,
  PieChart,
  FileText,
  Activity,
  Target,
  Zap
} from 'lucide-react';
import { PetiumMascot } from './PetiumMascot';

interface ChartData {
  name: string;
  value: number;
  color: string;
}

export function PetiumRelatorios() {
  const [selectedPeriod, setSelectedPeriod] = useState('30dias');
  const [activeTab, setActiveTab] = useState('financeiro');
  const [showInsight, setShowInsight] = useState(false);

  const financeiroData: ChartData[] = [
    { name: 'Banho e Tosa', value: 4500, color: '#8b4513' },
    { name: 'Consultas', value: 3200, color: '#cd7f32' },
    { name: 'Produtos', value: 2100, color: '#d4af37' },
    { name: 'Pacotes', value: 1800, color: '#ff8c69' },
    { name: 'Day Care', value: 1200, color: '#dda0dd' }
  ];

  const clientesData: ChartData[] = [
    { name: 'Novos', value: 25, color: '#8b4513' },
    { name: 'Recorrentes', value: 68, color: '#cd7f32' },
    { name: 'Inativos', value: 12, color: '#d4af37' }
  ];

  const servicosData: ChartData[] = [
    { name: 'Banho', value: 120, color: '#8b4513' },
    { name: 'Tosa', value: 85, color: '#cd7f32' },
    { name: 'Consulta', value: 65, color: '#d4af37' },
    { name: 'Vacinação', value: 45, color: '#ff8c69' },
    { name: 'Outros', value: 30, color: '#dda0dd' }
  ];

  const insights = [
    {
      icon: TrendingUp,
      title: 'Crescimento Acelerado',
      description: 'Receita 23% maior que o mês anterior',
      trend: 'positive',
      action: 'Manter estratégia atual'
    },
    {
      icon: Users,
      title: 'Novos Clientes',
      description: '18 novos clientes este mês',
      trend: 'positive',
      action: 'Focar em retenção'
    },
    {
      icon: Target,
      title: 'Meta Mensal',
      description: '87% da meta de receita atingida',
      trend: 'neutral',
      action: 'Acelerar vendas'
    },
    {
      icon: Zap,
      title: 'Serviço Popular',
      description: 'Banho Premium em alta demanda',
      trend: 'positive',
      action: 'Expandir horários'
    }
  ];

  const handleGenerateInsight = () => {
    setShowInsight(true);
    setTimeout(() => setShowInsight(false), 5000);
  };

  return (
    <div className="space-y-6" role="main" aria-label="Módulo de Relatórios">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold">📊 Central de Relatórios</h1>
          <p className="text-muted-foreground mt-2">
            Analytics inteligentes para decisões estratégicas
          </p>
        </div>

        <div className="flex items-center gap-4">
          <PetiumMascot 
            variant="thinking" 
            size="small"
            message={showInsight ? "🧠 Insights prontos! Vamos analisar os dados!" : "Que tal gerar insights automáticos?"}
            animate={showInsight}
          />
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7dias">Últimos 7 dias</SelectItem>
              <SelectItem value="30dias">Últimos 30 dias</SelectItem>
              <SelectItem value="90dias">Últimos 90 dias</SelectItem>
              <SelectItem value="12meses">Últimos 12 meses</SelectItem>
            </SelectContent>
          </Select>
          <Button 
            onClick={handleGenerateInsight}
            className="bg-gradient-to-r from-primary to-accent-copper"
          >
            <Zap className="w-4 h-4 mr-2" />
            Gerar Insights
          </Button>
        </div>
      </div>

      {/* Insights Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {insights.map((insight, index) => (
          <Card key={index} className={`petium-card hover:shadow-lg transition-all duration-300 ${
            showInsight ? 'petium-glow' : ''
          }`}>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${
                  insight.trend === 'positive' ? 'bg-green-100 dark:bg-green-900/20' :
                  insight.trend === 'negative' ? 'bg-red-100 dark:bg-red-900/20' :
                  'bg-yellow-100 dark:bg-yellow-900/20'
                }`}>
                  <insight.icon className={`w-6 h-6 ${
                    insight.trend === 'positive' ? 'text-green-600' :
                    insight.trend === 'negative' ? 'text-red-600' :
                    'text-yellow-600'
                  }`} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm">{insight.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{insight.description}</p>
                  <Badge variant="outline" className="mt-2 text-xs">
                    {insight.action}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabs de Relatórios */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="flex items-center justify-between">
          <TabsList className="grid w-full max-w-2xl grid-cols-4">
            <TabsTrigger value="financeiro" className="flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Financeiro
            </TabsTrigger>
            <TabsTrigger value="clientes" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Clientes
            </TabsTrigger>
            <TabsTrigger value="servicos" className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Serviços
            </TabsTrigger>
            <TabsTrigger value="performance" className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Performance
            </TabsTrigger>
          </TabsList>

          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Exportar PDF
          </Button>
        </div>

        <TabsContent value="financeiro" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="petium-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Receita por Categoria
                </CardTitle>
                <CardDescription>
                  Distribuição de receitas nos últimos {selectedPeriod.replace('dias', ' dias').replace('meses', ' meses')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {financeiroData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-sm font-medium">{item.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold">
                          R$ {item.value.toLocaleString('pt-BR')}
                        </span>
                        <div className="w-24 bg-muted rounded-full h-2 mt-1">
                          <div 
                            className="h-2 rounded-full transition-all duration-500"
                            style={{ 
                              backgroundColor: item.color,
                              width: `${(item.value / Math.max(...financeiroData.map(d => d.value))) * 100}%`
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-accent/20 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Total Geral</span>
                    <span className="text-xl font-bold text-primary">
                      R$ {financeiroData.reduce((acc, item) => acc + item.value, 0).toLocaleString('pt-BR')}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="petium-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Evolução Mensal
                </CardTitle>
                <CardDescription>
                  Comparativo de performance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-green-600">+23.5%</p>
                    <p className="text-sm text-muted-foreground">Crescimento vs mês anterior</p>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Receita Bruta</span>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">R$ 12.800</span>
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Lucro Líquido</span>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">R$ 8.650</span>
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Ticket Médio</span>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">R$ 142</span>
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      </div>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full">
                    <FileText className="w-4 h-4 mr-2" />
                    Relatório Detalhado
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="clientes" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="petium-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="w-5 h-5" />
                  Segmentação de Clientes
                </CardTitle>
                <CardDescription>
                  Distribuição da base de clientes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {clientesData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-sm font-medium">{item.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold">{item.value}%</span>
                        <div className="w-20 bg-muted rounded-full h-2 mt-1">
                          <div 
                            className="h-2 rounded-full transition-all duration-500"
                            style={{ 
                              backgroundColor: item.color,
                              width: `${item.value}%`
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Métricas de Retenção</CardTitle>
                <CardDescription>
                  Indicadores de fidelização
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Taxa de Retenção</span>
                      <span className="font-bold text-green-600">87%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full w-[87%] transition-all duration-500" />
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Frequência Média</span>
                      <span className="font-bold">2.3x/mês</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full w-[76%] transition-all duration-500" />
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">NPS Score</span>
                      <span className="font-bold text-green-600">8.9</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full w-[89%] transition-all duration-500" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="servicos" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="petium-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Serviços Mais Solicitados
                </CardTitle>
                <CardDescription>
                  Ranking de popularidade
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {servicosData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-xs font-bold text-primary">
                          {index + 1}
                        </div>
                        <span className="text-sm font-medium">{item.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold">{item.value}</span>
                        <span className="text-xs text-muted-foreground ml-1">agendamentos</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Eficiência Operacional</CardTitle>
                <CardDescription>
                  Indicadores de produtividade
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <p className="text-2xl font-bold text-green-600">94%</p>
                    <p className="text-sm text-green-800 dark:text-green-200">
                      Taxa de Ocupação
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <p className="text-lg font-bold">4.8</p>
                      <p className="text-xs text-muted-foreground">Avaliação Média</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold">12min</p>
                      <p className="text-xs text-muted-foreground">Tempo Médio</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="petium-card">
              <CardHeader>
                <CardTitle className="text-center">Performance Geral</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto relative">
                    <div className="w-full h-full rounded-full border-8 border-muted flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-green-600">92%</p>
                        <p className="text-xs text-muted-foreground">Score Geral</p>
                      </div>
                    </div>
                    <div className="absolute inset-0 rounded-full border-8 border-transparent border-t-green-500 transform rotate-[330deg]" />
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground">
                    Excelente performance no período
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Próximas Ações</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
                    <div>
                      <p className="text-sm font-medium">Expandir Banho Premium</p>
                      <p className="text-xs text-muted-foreground">Alta demanda identificada</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2" />
                    <div>
                      <p className="text-sm font-medium">Revisar Preços</p>
                      <p className="text-xs text-muted-foreground">Ajuste de margem</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
                    <div>
                      <p className="text-sm font-medium">Marketing Digital</p>
                      <p className="text-xs text-muted-foreground">Aumentar conversão</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Previsões IA</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center p-3 bg-primary/10 rounded-lg">
                    <p className="text-lg font-bold text-primary">R$ 15.2k</p>
                    <p className="text-xs text-muted-foreground">Receita prevista próximo mês</p>
                  </div>
                  <div className="text-center p-3 bg-accent-gold/10 rounded-lg">
                    <p className="text-lg font-bold text-accent-gold">+28%</p>
                    <p className="text-xs text-muted-foreground">Crescimento estimado</p>
                  </div>
                  <Button variant="outline" className="w-full text-xs">
                    <Zap className="w-3 h-3 mr-2" />
                    Ver Análise Completa
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}