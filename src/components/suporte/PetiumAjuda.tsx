import React, { useState } from 'react';
import { 
  HelpCircle, 
  Search, 
  MessageCircle, 
  Mail, 
  Phone,
  FileText,
  Video,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Send,
  Clock,
  CheckCircle
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/collapsible';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';

interface FAQItem {
  id: number;
  category: string;
  question: string;
  answer: string;
  helpful: number;
  views: number;
}

interface SupportTicket {
  id: number;
  subject: string;
  status: 'aberto' | 'andamento' | 'resolvido' | 'fechado';
  priority: 'baixa' | 'media' | 'alta' | 'urgente';
  createdAt: string;
  lastUpdate: string;
  category: string;
}

const faqItems: FAQItem[] = [
  {
    id: 1,
    category: 'Agendamentos',
    question: 'Como cancelar um agendamento?',
    answer: 'Para cancelar um agendamento, acesse a tela de Agenda, encontre o agendamento desejado e clique no botão de cancelar (X). Você pode enviar uma notificação automática para o cliente informando sobre o cancelamento.',
    helpful: 24,
    views: 156
  },
  {
    id: 2,
    category: 'Agendamentos',
    question: 'Como reagendar um atendimento?',
    answer: 'Na tela de Agenda, clique no agendamento que deseja alterar, depois clique em "Editar". Você pode alterar a data, horário, funcionário ou serviço. As alterações podem ser notificadas automaticamente para o cliente.',
    helpful: 18,
    views: 142
  },
  {
    id: 3,
    category: 'Clientes',
    question: 'Como cadastrar um novo cliente?',
    answer: 'Vá para a tela de Clientes e clique em "Novo Cliente". Preencha os dados obrigatórios: nome, telefone e e-mail. Você também pode adicionar endereço, data de nascimento e observações.',
    helpful: 32,
    views: 203
  },
  {
    id: 4,
    category: 'Pets',
    question: 'Como adicionar múltiplos pets para um cliente?',
    answer: 'Na ficha do cliente, acesse a aba "Pets" e clique em "Adicionar Pet". Você pode cadastrar quantos pets precisar para o mesmo cliente. Cada pet terá sua própria ficha com histórico de atendimentos.',
    helpful: 15,
    views: 98
  },
  {
    id: 5,
    category: 'Financeiro',
    question: 'Como registrar uma despesa?',
    answer: 'Na tela Financeiro, clique em "Nova Transação", selecione "Despesa", escolha a categoria (produtos, salários, aluguel, etc.), preencha o valor e descrição. Você pode também anexar comprovantes.',
    helpful: 21,
    views: 167
  },
  {
    id: 6,
    category: 'Estoque',
    question: 'Como configurar alertas de estoque baixo?',
    answer: 'No cadastro de cada produto, defina a quantidade mínima no campo "Estoque Mínimo". O sistema alertará automaticamente quando o estoque atingir este limite.',
    helpful: 19,
    views: 134
  },
  {
    id: 7,
    category: 'Notificações',
    question: 'Como enviar lembretes automáticos?',
    answer: 'Acesse Configurações > Notificações e ative "Lembrete 24h antes". O sistema enviará automaticamente lembretes para os clientes um dia antes do agendamento via WhatsApp ou SMS.',
    helpful: 28,
    views: 189
  },
  {
    id: 8,
    category: 'Relatórios',
    question: 'Como exportar relatórios?',
    answer: 'Na tela de Relatórios, configure o período e tipo desejado, depois clique em "Exportar". Você pode baixar em formato PDF ou Excel. Os relatórios incluem gráficos e tabelas detalhadas.',
    helpful: 16,
    views: 112
  }
];

const supportTickets: SupportTicket[] = [
  {
    id: 1,
    subject: 'Erro ao enviar notificações WhatsApp',
    status: 'andamento',
    priority: 'alta',
    createdAt: '2024-05-18T14:30:00',
    lastUpdate: '2024-05-19T09:15:00',
    category: 'Integração'
  },
  {
    id: 2,
    subject: 'Dúvida sobre relatórios financeiros',
    status: 'resolvido',
    priority: 'media',
    createdAt: '2024-05-15T11:20:00',
    lastUpdate: '2024-05-16T16:45:00',
    category: 'Relatórios'
  }
];

const categories = [
  'Agendamentos',
  'Clientes',
  'Pets',
  'Serviços',
  'Estoque',
  'Financeiro',
  'Notificações',
  'Relatórios',
  'Configurações',
  'Integração'
];

export function PetiumAjuda() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('todas');
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [showContactForm, setShowContactForm] = useState(false);
  const [contactForm, setContactForm] = useState({
    subject: '',
    category: '',
    priority: '',
    message: ''
  });

  const filteredFAQ = faqItems.filter(item => {
    const matchesSearch = searchTerm === '' || 
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'todas' || item.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'aberto': return 'bg-blue-100 text-blue-800';
      case 'andamento': return 'bg-yellow-100 text-yellow-800';
      case 'resolvido': return 'bg-green-100 text-green-800';
      case 'fechado': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'baixa': return 'bg-green-100 text-green-800';
      case 'media': return 'bg-yellow-100 text-yellow-800';
      case 'alta': return 'bg-orange-100 text-orange-800';
      case 'urgente': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleSubmitContact = () => {
    console.log('Enviando ticket de suporte:', contactForm);
    setShowContactForm(false);
    setContactForm({
      subject: '',
      category: '',
      priority: '',
      message: ''
    });
  };

  const handleFAQHelpful = (id: number) => {
    console.log(`FAQ ${id} marcado como útil`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Central de Ajuda</h1>
          <p className="text-muted-foreground">Encontre respostas e obtenha suporte técnico</p>
        </div>
        
        <Dialog open={showContactForm} onOpenChange={setShowContactForm}>
          <DialogTrigger asChild>
            <Button>
              <MessageCircle className="h-4 w-4 mr-2" />
              Contatar Suporte
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Contatar Suporte</DialogTitle>
              <DialogDescription>Descreva sua dúvida ou problema</DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="subject">Assunto</Label>
                <Input
                  id="subject"
                  placeholder="Resumo do problema..."
                  value={contactForm.subject}
                  onChange={(e) => setContactForm(prev => ({ ...prev, subject: e.target.value }))}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Categoria</Label>
                  <Select value={contactForm.category} onValueChange={(value) => setContactForm(prev => ({ ...prev, category: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(category => (
                        <SelectItem key={category} value={category}>{category}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="priority">Prioridade</Label>
                  <Select value={contactForm.priority} onValueChange={(value) => setContactForm(prev => ({ ...prev, priority: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="baixa">Baixa</SelectItem>
                      <SelectItem value="media">Média</SelectItem>
                      <SelectItem value="alta">Alta</SelectItem>
                      <SelectItem value="urgente">Urgente</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message">Descrição detalhada</Label>
                <Textarea
                  id="message"
                  placeholder="Descreva o problema ou dúvida..."
                  value={contactForm.message}
                  onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                  rows={4}
                />
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setShowContactForm(false)} className="flex-1">
                  Cancelar
                </Button>
                <Button onClick={handleSubmitContact} className="flex-1">
                  <Send className="h-4 w-4 mr-2" />
                  Enviar
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Contatos Rápidos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <MessageCircle className="h-8 w-8 text-primary mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Chat Online</h3>
            <p className="text-sm text-muted-foreground mb-3">Atendimento instantâneo</p>
            <p className="text-xs text-green-600">Online agora</p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <Mail className="h-8 w-8 text-primary mx-auto mb-3" />
            <h3 className="font-semibold mb-2">E-mail</h3>
            <p className="text-sm text-muted-foreground mb-3">suporte@petium.com.br</p>
            <p className="text-xs text-muted-foreground">Resposta em até 2h</p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <Phone className="h-8 w-8 text-primary mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Telefone</h3>
            <p className="text-sm text-muted-foreground mb-3">(11) 4000-1234</p>
            <p className="text-xs text-muted-foreground">Seg a Sex, 8h às 18h</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="faq" className="w-full">
        <TabsList>
          <TabsTrigger value="faq">FAQ</TabsTrigger>
          <TabsTrigger value="guides">Guias</TabsTrigger>
          <TabsTrigger value="tickets">Meus Tickets</TabsTrigger>
          <TabsTrigger value="videos">Vídeos</TabsTrigger>
        </TabsList>
        
        <TabsContent value="faq" className="space-y-6">
          {/* Busca e Filtros */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Buscar nas perguntas frequentes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todas">Todas Categorias</SelectItem>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* FAQ Items */}
          <div className="space-y-4">
            {filteredFAQ.map((item) => (
              <Card key={item.id}>
                <Collapsible
                  open={expandedFAQ === item.id}
                  onOpenChange={(open) => setExpandedFAQ(open ? item.id : null)}
                >
                  <CollapsibleTrigger asChild>
                    <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline">{item.category}</Badge>
                            <span className="text-xs text-muted-foreground">
                              {item.views} visualizações • {item.helpful} úteis
                            </span>
                          </div>
                          <CardTitle className="text-left">{item.question}</CardTitle>
                        </div>
                        {expandedFAQ === item.id ? (
                          <ChevronDown className="h-5 w-5" />
                        ) : (
                          <ChevronRight className="h-5 w-5" />
                        )}
                      </div>
                    </CardHeader>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">{item.answer}</p>
                      <div className="flex items-center justify-between">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleFAQHelpful(item.id)}
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Isso foi útil
                        </Button>
                        <div className="text-xs text-muted-foreground">
                          Esta resposta ajudou {item.helpful} pessoas
                        </div>
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="guides" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <FileText className="h-8 w-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Primeiros Passos</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Configure seu petshop e comece a usar o PETIUM
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Abrir Guia
                </Button>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <FileText className="h-8 w-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Gestão de Agenda</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Como organizar e otimizar seus agendamentos
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Abrir Guia
                </Button>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <FileText className="h-8 w-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Relatórios e Análises</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Extraia insights dos seus dados de negócio
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Abrir Guia
                </Button>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <FileText className="h-8 w-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Configuração WhatsApp</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Integre o WhatsApp para notificações automáticas
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Abrir Guia
                </Button>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <FileText className="h-8 w-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Backup e Segurança</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Proteja os dados do seu petshop
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Abrir Guia
                </Button>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <FileText className="h-8 w-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Melhores Práticas</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Dicas para maximizar seus resultados
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Abrir Guia
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="tickets" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Meus Tickets de Suporte</CardTitle>
              <CardDescription>Acompanhe suas solicitações de suporte</CardDescription>
            </CardHeader>
            <CardContent>
              {supportTickets.length === 0 ? (
                <div className="text-center py-8">
                  <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-medium mb-2">Nenhum ticket aberto</h3>
                  <p className="text-muted-foreground mb-4">
                    Você não possui tickets de suporte no momento.
                  </p>
                  <Button onClick={() => setShowContactForm(true)}>
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Criar Ticket
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {supportTickets.map((ticket) => (
                    <div key={ticket.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-semibold">#{ticket.id} - {ticket.subject}</h4>
                          <p className="text-sm text-muted-foreground">{ticket.category}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getPriorityColor(ticket.priority)}>
                            {ticket.priority}
                          </Badge>
                          <Badge className={getStatusColor(ticket.status)}>
                            {ticket.status}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          Criado: {new Date(ticket.createdAt).toLocaleString('pt-BR')}
                        </span>
                        <span>
                          Última atualização: {new Date(ticket.lastUpdate).toLocaleString('pt-BR')}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="videos" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <Video className="h-8 w-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Tour pelo Sistema</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Conheça todas as funcionalidades do PETIUM (5:30)
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  <Video className="h-4 w-4 mr-2" />
                  Assistir
                </Button>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <Video className="h-8 w-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Criando Agendamentos</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Como criar e gerenciar agendamentos (3:15)
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  <Video className="h-4 w-4 mr-2" />
                  Assistir
                </Button>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <Video className="h-8 w-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Configurando Notificações</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Configure o WhatsApp e automações (4:45)
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  <Video className="h-4 w-4 mr-2" />
                  Assistir
                </Button>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <Video className="h-8 w-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Relatórios Financeiros</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Extraia insights dos seus dados (6:20)
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  <Video className="h-4 w-4 mr-2" />
                  Assistir
                </Button>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <Video className="h-8 w-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Gestão de Estoque</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Controle produtos e fornecedores (4:10)
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  <Video className="h-4 w-4 mr-2" />
                  Assistir
                </Button>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <Video className="h-8 w-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Dicas de Produtividade</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Aproveite ao máximo o sistema (7:05)
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  <Video className="h-4 w-4 mr-2" />
                  Assistir
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}