import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  CreditCard, 
  Calendar,
  Filter,
  Download,
  Eye,
  Plus,
  AlertCircle
} from 'lucide-react';
import { PetiumMascot } from './PetiumMascot';

interface Transaction {
  id: string;
  type: 'receita' | 'despesa';
  description: string;
  amount: number;
  date: string;
  category: string;
  status: 'pago' | 'pendente' | 'atrasado';
  client?: string;
}

export function PetiumFinanceiro() {
  const [activeTab, setActiveTab] = useState('overview');
  const [showMascotCelebration, setShowMascotCelebration] = useState(false);

  const transactions: Transaction[] = [
    {
      id: '1',
      type: 'receita',
      description: 'Banho e Tosa - Bella',
      amount: 120.00,
      date: '2024-01-15',
      category: 'Serviços',
      status: 'pago',
      client: 'Maria Silva'
    },
    {
      id: '2',
      type: 'receita',
      description: 'Consulta Veterinária - Max',
      amount: 180.00,
      date: '2024-01-15',
      category: 'Consultas',
      status: 'pago',
      client: 'João Santos'
    },
    {
      id: '3',
      type: 'despesa',
      description: 'Fornecedor - Ração Premium',
      amount: 450.00,
      date: '2024-01-14',
      category: 'Produtos',
      status: 'pago'
    },
    {
      id: '4',
      type: 'receita',
      description: 'Pacote Mensal - Lucky',
      amount: 350.00,
      date: '2024-01-13',
      category: 'Pacotes',
      status: 'pendente',
      client: 'Ana Costa'
    }
  ];

  const totalReceitas = transactions
    .filter(t => t.type === 'receita' && t.status === 'pago')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalDespesas = transactions
    .filter(t => t.type === 'despesa' && t.status === 'pago')
    .reduce((acc, t) => acc + t.amount, 0);

  const lucroLiquido = totalReceitas - totalDespesas;

  const handleMetaAlcancada = () => {
    setShowMascotCelebration(true);
    setTimeout(() => setShowMascotCelebration(false), 3000);
  };

  return (
    <div className="space-y-6" role="main" aria-label="Módulo Financeiro">
      {/* Header com mascote */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold">💰 Centro Financeiro</h1>
          <p className="text-muted-foreground mt-2">
            Controle total das suas finanças com inteligência PETIUM
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <PetiumMascot 
            variant="happy" 
            size="small"
            message={showMascotCelebration ? "🎉 Parabéns! Meta mensal alcançada!" : "Vamos conquistar mais metas hoje!"}
            animate={showMascotCelebration}
          />
          <Button 
            onClick={() => handleMetaAlcancada()}
            className="bg-gradient-to-r from-primary to-accent-copper"
          >
            <Plus className="w-4 h-4 mr-2" />
            Nova Transação
          </Button>
        </div>
      </div>

      {/* Cards de Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="petium-card hover:shadow-lg transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Receitas do Mês</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" aria-hidden="true" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              R$ {totalReceitas.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-muted-foreground">
              +12.5% em relação ao mês anterior
            </p>
          </CardContent>
        </Card>

        <Card className="petium-card hover:shadow-lg transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Despesas do Mês</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" aria-hidden="true" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              R$ {totalDespesas.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-muted-foreground">
              -3.2% em relação ao mês anterior
            </p>
          </CardContent>
        </Card>

        <Card className="petium-card hover:shadow-lg transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lucro Líquido</CardTitle>
            <DollarSign className="h-4 w-4 text-primary" aria-hidden="true" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${lucroLiquido >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              R$ {lucroLiquido.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-muted-foreground">
              Meta mensal: R$ 5.000,00
            </p>
          </CardContent>
        </Card>

        <Card className="petium-card hover:shadow-lg transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Contas Pendentes</CardTitle>
            <AlertCircle className="h-4 w-4 text-yellow-600" aria-hidden="true" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">3</div>
            <p className="text-xs text-muted-foreground">
              R$ 350,00 a receber
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs de Conteúdo */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="flex items-center justify-between">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Visão Geral
            </TabsTrigger>
            <TabsTrigger value="transactions" className="flex items-center gap-2">
              <CreditCard className="w-4 h-4" />
              Transações
            </TabsTrigger>
            <TabsTrigger value="reports" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Relatórios
            </TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filtrar
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Exportar
            </Button>
          </div>
        </div>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Fluxo de Caixa Mensal</CardTitle>
                <CardDescription>
                  Visualização do movimento financeiro
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-green-800 dark:text-green-200">
                        Entradas
                      </p>
                      <p className="text-lg font-bold text-green-600">
                        R$ {totalReceitas.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-green-600" />
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-red-800 dark:text-red-200">
                        Saídas
                      </p>
                      <p className="text-lg font-bold text-red-600">
                        R$ {totalDespesas.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                    <TrendingDown className="w-8 h-8 text-red-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Metas e Conquistas</CardTitle>
                <CardDescription>
                  Seu progresso financeiro mensal
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Meta de Receita</span>
                      <span className="text-sm text-muted-foreground">
                        {Math.round((totalReceitas / 8000) * 100)}%
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min((totalReceitas / 8000) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Meta de Lucro</span>
                      <span className="text-sm text-muted-foreground">
                        {Math.round((lucroLiquido / 5000) * 100)}%
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(Math.max((lucroLiquido / 5000) * 100, 0), 100)}%` }}
                      />
                    </div>
                  </div>

                  <Button 
                    onClick={handleMetaAlcancada}
                    className="w-full mt-4 bg-gradient-to-r from-accent-copper to-accent-gold"
                  >
                    🏆 Verificar Conquistas
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-6">
          <Card className="petium-card">
            <CardHeader>
              <CardTitle>Transações Recentes</CardTitle>
              <CardDescription>
                Histórico completo de movimentações financeiras
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions.map((transaction) => (
                  <div 
                    key={transaction.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${
                        transaction.type === 'receita' ? 'bg-green-500' : 'bg-red-500'
                      }`} />
                      <div>
                        <p className="font-medium">{transaction.description}</p>
                        <p className="text-sm text-muted-foreground">
                          {transaction.client && `${transaction.client} • `}
                          {transaction.category} • {new Date(transaction.date).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className={`font-bold ${
                        transaction.type === 'receita' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {transaction.type === 'receita' ? '+' : '-'}R$ {transaction.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </p>
                      <Badge 
                        variant={transaction.status === 'pago' ? 'default' : 
                                transaction.status === 'pendente' ? 'secondary' : 'destructive'}
                      >
                        {transaction.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Relatórios Disponíveis</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full justify-start">
                  <Download className="w-4 h-4 mr-2" />
                  Demonstrativo Mensal
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Download className="w-4 h-4 mr-2" />
                  Fluxo de Caixa
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Download className="w-4 h-4 mr-2" />
                  Análise de Categorias
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Download className="w-4 h-4 mr-2" />
                  Contas a Receber
                </Button>
              </CardContent>
            </Card>

            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Próximas Funcionalidades</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>🚀 Integração com bancos (PIX automático)</p>
                  <p>📊 Dashboards interativos com gráficos</p>
                  <p>🔔 Alertas de vencimento via WhatsApp</p>
                  <p>📈 Previsões baseadas em IA</p>
                  <p>🏦 Conciliação bancária automática</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}