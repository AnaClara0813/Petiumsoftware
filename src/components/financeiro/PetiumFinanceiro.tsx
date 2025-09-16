import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  CreditCard,
  Banknote,
  Calendar,
  Download,
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

interface Transaction {
  id: number;
  date: string;
  type: 'receita' | 'despesa';
  category: string;
  description: string;
  amount: number;
  paymentMethod: 'dinheiro' | 'cartao' | 'pix' | 'transferencia';
  status: 'pago' | 'pendente' | 'atrasado';
  customer?: string;
  employee?: string;
  notes?: string;
}

const transactions: Transaction[] = [
  {
    id: 1,
    date: '2024-05-20',
    type: 'receita',
    category: 'Banho e Tosa',
    description: 'Banho e Tosa - Buddy',
    amount: 80,
    paymentMethod: 'cartao',
    status: 'pago',
    customer: 'Maria Silva',
    employee: 'Ana Tosadora'
  },
  {
    id: 2,
    date: '2024-05-20',
    type: 'receita',
    category: 'Consulta',
    description: 'Consulta Veterinária - Luna',
    amount: 120,
    paymentMethod: 'pix',
    status: 'pago',
    customer: 'João Santos',
    employee: 'Dr. Carlos'
  },
  {
    id: 3,
    date: '2024-05-20',
    type: 'despesa',
    category: 'Produtos',
    description: 'Compra de shampoos - PetCare Ltda',
    amount: 450,
    paymentMethod: 'transferencia',
    status: 'pago',
    notes: 'Estoque reposição'
  },
  {
    id: 4,
    date: '2024-05-19',
    type: 'receita',
    category: 'Banho',
    description: 'Banho - Max',
    amount: 45,
    paymentMethod: 'dinheiro',
    status: 'pago',
    customer: 'Ana Costa',
    employee: 'Ana Tosadora'
  },
  {
    id: 5,
    date: '2024-05-19',
    type: 'despesa',
    category: 'Salários',
    description: 'Salário - Ana Tosadora',
    amount: 2500,
    paymentMethod: 'transferencia',
    status: 'pago'
  },
  {
    id: 6,
    date: '2024-05-18',
    type: 'receita',
    category: 'Tosa',
    description: 'Tosa - Bella',
    amount: 60,
    paymentMethod: 'cartao',
    status: 'pendente',
    customer: 'Carlos Oliveira',
    employee: 'Ana Tosadora'
  },
  {
    id: 7,
    date: '2024-05-17',
    type: 'despesa',
    category: 'Aluguel',
    description: 'Aluguel do estabelecimento',
    amount: 3500,
    paymentMethod: 'transferencia',
    status: 'pago'
  },
  {
    id: 8,
    date: '2024-05-15',
    type: 'receita',
    category: 'Vacinação',
    description: 'Vacina V10 - Rex',
    amount: 80,
    paymentMethod: 'pix',
    status: 'atrasado',
    customer: 'Roberto Lima',
    employee: 'Dr. Carlos'
  }
];

const monthlyData = [
  { month: 'Jan', receitas: 18500, despesas: 12000 },
  { month: 'Fev', receitas: 22000, despesas: 13500 },
  { month: 'Mar', receitas: 25500, despesas: 15000 },
  { month: 'Abr', receitas: 28000, despesas: 16500 },
  { month: 'Mai', receitas: 32000, despesas: 18000 }
];

const categoryData = [
  { name: 'Banho e Tosa', value: 12500, color: '#8b4513' },
  { name: 'Consultas', value: 8000, color: '#cd7f32' },
  { name: 'Vacinação', value: 4500, color: '#d4af37' },
  { name: 'Produtos', value: 3200, color: '#ff8c69' },
  { name: 'Outros', value: 1800, color: '#dda0dd' }
];

const paymentMethods = [
  { value: 'dinheiro', label: 'Dinheiro' },
  { value: 'cartao', label: 'Cartão' },
  { value: 'pix', label: 'PIX' },
  { value: 'transferencia', label: 'Transferência' }
];

const categories = {
  receita: [
    'Banho e Tosa',
    'Banho',
    'Tosa',
    'Consulta',
    'Vacinação',
    'Produtos',
    'Medicamentos',
    'Outros'
  ],
  despesa: [
    'Produtos',
    'Medicamentos',
    'Salários',
    'Aluguel',
    'Energia',
    'Água',
    'Internet',
    'Marketing',
    'Equipamentos',
    'Outros'
  ]
};

export function PetiumFinanceiro() {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('todos');
  const [statusFilter, setStatusFilter] = useState('todos');
  const [dateFilter, setDateFilter] = useState('');
  const [showNewTransaction, setShowNewTransaction] = useState(false);

  const [newTransaction, setNewTransaction] = useState({
    type: 'receita' as 'receita' | 'despesa',
    category: '',
    description: '',
    amount: 0,
    paymentMethod: '',
    customer: '',
    notes: ''
  });

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = searchTerm === '' || 
      transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.customer?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'todos' || transaction.type === typeFilter;
    const matchesStatus = statusFilter === 'todos' || transaction.status === statusFilter;
    const matchesDate = dateFilter === '' || transaction.date === dateFilter;
    
    return matchesSearch && matchesType && matchesStatus && matchesDate;
  });

  const totalReceitas = transactions
    .filter(t => t.type === 'receita' && t.status === 'pago')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalDespesas = transactions
    .filter(t => t.type === 'despesa' && t.status === 'pago')
    .reduce((sum, t) => sum + t.amount, 0);

  const receitasPendentes = transactions
    .filter(t => t.type === 'receita' && t.status === 'pendente')
    .reduce((sum, t) => sum + t.amount, 0);

  const contasAtrasadas = transactions
    .filter(t => t.status === 'atrasado')
    .length;

  const saldoLiquido = totalReceitas - totalDespesas;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pago': return 'bg-green-100 text-green-800';
      case 'pendente': return 'bg-yellow-100 text-yellow-800';
      case 'atrasado': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pago': return <CheckCircle className="h-4 w-4" />;
      case 'pendente': return <Clock className="h-4 w-4" />;
      case 'atrasado': return <AlertCircle className="h-4 w-4" />;
      default: return null;
    }
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'dinheiro': return <Banknote className="h-4 w-4" />;
      case 'cartao': return <CreditCard className="h-4 w-4" />;
      case 'pix': 
      case 'transferencia': return <DollarSign className="h-4 w-4" />;
      default: return <DollarSign className="h-4 w-4" />;
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const handleSaveTransaction = () => {
    console.log('Salvando transação:', newTransaction);
    setShowNewTransaction(false);
    setNewTransaction({
      type: 'receita',
      category: '',
      description: '',
      amount: 0,
      paymentMethod: '',
      customer: '',
      notes: ''
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Financeiro</h1>
          <p className="text-muted-foreground">Controle financeiro e fluxo de caixa</p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
          <Dialog open={showNewTransaction} onOpenChange={setShowNewTransaction}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Nova Transação
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Nova Transação</DialogTitle>
                <DialogDescription>Registrar uma nova movimentação financeira</DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="transactionType">Tipo</Label>
                    <Select 
                      value={newTransaction.type} 
                      onValueChange={(value: 'receita' | 'despesa') => 
                        setNewTransaction(prev => ({ ...prev, type: value, category: '' }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="receita">Receita</SelectItem>
                        <SelectItem value="despesa">Despesa</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="transactionCategory">Categoria</Label>
                    <Select 
                      value={newTransaction.category} 
                      onValueChange={(value) => setNewTransaction(prev => ({ ...prev, category: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories[newTransaction.type].map(category => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="transactionDescription">Descrição</Label>
                  <Input
                    id="transactionDescription"
                    placeholder="Descrição da transação"
                    value={newTransaction.description}
                    onChange={(e) => setNewTransaction(prev => ({ ...prev, description: e.target.value }))}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="transactionAmount">Valor (R$)</Label>
                    <Input
                      id="transactionAmount"
                      type="number"
                      step="0.01"
                      value={newTransaction.amount}
                      onChange={(e) => setNewTransaction(prev => ({ ...prev, amount: Number(e.target.value) }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="transactionPayment">Pagamento</Label>
                    <Select 
                      value={newTransaction.paymentMethod} 
                      onValueChange={(value) => setNewTransaction(prev => ({ ...prev, paymentMethod: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Método" />
                      </SelectTrigger>
                      <SelectContent>
                        {paymentMethods.map(method => (
                          <SelectItem key={method.value} value={method.value}>
                            {method.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                {newTransaction.type === 'receita' && (
                  <div className="space-y-2">
                    <Label htmlFor="transactionCustomer">Cliente (opcional)</Label>
                    <Input
                      id="transactionCustomer"
                      placeholder="Nome do cliente"
                      value={newTransaction.customer}
                      onChange={(e) => setNewTransaction(prev => ({ ...prev, customer: e.target.value }))}
                    />
                  </div>
                )}
                
                <div className="space-y-2">
                  <Label htmlFor="transactionNotes">Observações</Label>
                  <Textarea
                    id="transactionNotes"
                    placeholder="Observações sobre a transação..."
                    value={newTransaction.notes}
                    onChange={(e) => setNewTransaction(prev => ({ ...prev, notes: e.target.value }))}
                  />
                </div>
                
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setShowNewTransaction(false)} className="flex-1">
                    Cancelar
                  </Button>
                  <Button onClick={handleSaveTransaction} className="flex-1">
                    Salvar
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Receitas do Mês</p>
                <p className="text-2xl font-bold text-green-600">{formatCurrency(totalReceitas)}</p>
                <p className="text-xs text-green-600 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +12% vs mês anterior
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Despesas do Mês</p>
                <p className="text-2xl font-bold text-red-600">{formatCurrency(totalDespesas)}</p>
                <p className="text-xs text-red-600 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +5% vs mês anterior
                </p>
              </div>
              <TrendingDown className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Saldo Líquido</p>
                <p className={`text-2xl font-bold ${saldoLiquido >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatCurrency(saldoLiquido)}
                </p>
                <p className="text-xs text-muted-foreground">
                  Margem: {((saldoLiquido / totalReceitas) * 100).toFixed(1)}%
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
                <p className="text-sm font-medium text-muted-foreground">Pendências</p>
                <p className="text-2xl font-bold text-yellow-600">{formatCurrency(receitasPendentes)}</p>
                <p className="text-xs text-red-600 flex items-center">
                  <AlertCircle className="h-3 w-3 mr-1" />
                  {contasAtrasadas} em atraso
                </p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="transactions" className="w-full">
        <TabsList>
          <TabsTrigger value="transactions">Transações</TabsTrigger>
          <TabsTrigger value="analytics">Análises</TabsTrigger>
        </TabsList>
        
        <TabsContent value="transactions" className="space-y-4">
          {/* Filtros */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Buscar transações..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-[120px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos</SelectItem>
                    <SelectItem value="receita">Receitas</SelectItem>
                    <SelectItem value="despesa">Despesas</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[120px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos Status</SelectItem>
                    <SelectItem value="pago">Pago</SelectItem>
                    <SelectItem value="pendente">Pendente</SelectItem>
                    <SelectItem value="atrasado">Atrasado</SelectItem>
                  </SelectContent>
                </Select>
                
                <Input
                  type="date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="w-[140px]"
                />
              </div>
            </CardContent>
          </Card>

          {/* Tabela de Transações */}
          <Card>
            <CardHeader>
              <CardTitle>Movimentações Financeiras</CardTitle>
              <CardDescription>{filteredTransactions.length} transações encontradas</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Data</TableHead>
                    <TableHead>Descrição</TableHead>
                    <TableHead>Categoria</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead>Pagamento</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell>{new Date(transaction.date).toLocaleDateString('pt-BR')}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{transaction.description}</p>
                          {transaction.customer && (
                            <p className="text-sm text-muted-foreground">{transaction.customer}</p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{transaction.category}</Badge>
                      </TableCell>
                      <TableCell>
                        <span className={`font-bold ${
                          transaction.type === 'receita' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {transaction.type === 'receita' ? '+' : '-'}{formatCurrency(transaction.amount)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getPaymentMethodIcon(transaction.paymentMethod)}
                          <span className="text-sm capitalize">
                            {paymentMethods.find(p => p.value === transaction.paymentMethod)?.label}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(transaction.status)}>
                          <div className="flex items-center gap-1">
                            {getStatusIcon(transaction.status)}
                            <span className="capitalize">{transaction.status}</span>
                          </div>
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="analytics" className="space-y-6">
          {/* Gráficos */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Receitas vs Despesas */}
            <Card>
              <CardHeader>
                <CardTitle>Receitas vs Despesas</CardTitle>
                <CardDescription>Últimos 5 meses</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                    <Line type="monotone" dataKey="receitas" stroke="#10b981" strokeWidth={2} name="Receitas" />
                    <Line type="monotone" dataKey="despesas" stroke="#ef4444" strokeWidth={2} name="Despesas" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Receitas por Categoria */}
            <Card>
              <CardHeader>
                <CardTitle>Receitas por Categoria</CardTitle>
                <CardDescription>Distribuição do faturamento</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Resumo Mensal */}
          <Card>
            <CardHeader>
              <CardTitle>Evolução Mensal</CardTitle>
              <CardDescription>Crescimento do faturamento</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                  <Bar dataKey="receitas" fill="#8b4513" name="Receitas" />
                  <Bar dataKey="despesas" fill="#cd7f32" name="Despesas" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}