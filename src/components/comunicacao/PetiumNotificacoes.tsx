import React, { useState } from 'react';
import { 
  Bell, 
  MessageSquare, 
  Mail, 
  Phone,
  Send,
  Calendar,
  AlertTriangle,
  CheckCircle,
  Clock,
  Users,
  Settings,
  Search,
  Filter,
  Plus,
  Edit
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Switch } from '../ui/switch';
import { Checkbox } from '../ui/checkbox';

interface Notification {
  id: number;
  type: 'agendamento' | 'lembrete' | 'promocao' | 'sistema' | 'cobranca';
  title: string;
  message: string;
  recipient: string;
  channel: 'whatsapp' | 'sms' | 'email' | 'push';
  status: 'enviado' | 'pendente' | 'falhado' | 'entregue';
  sentAt: string;
  readAt?: string;
  scheduledFor?: string;
}

interface Template {
  id: number;
  name: string;
  type: 'agendamento' | 'lembrete' | 'promocao' | 'cobranca';
  subject: string;
  content: string;
  variables: string[];
  active: boolean;
}

const notifications: Notification[] = [
  {
    id: 1,
    type: 'agendamento',
    title: 'Confirmação de Agendamento',
    message: 'Olá Maria! Confirmamos seu agendamento para Buddy no dia 25/05 às 14h. Banho e Tosa com Ana. Até lá! 🐕',
    recipient: 'Maria Silva - (11) 99999-1234',
    channel: 'whatsapp',
    status: 'entregue',
    sentAt: '2024-05-20T10:30:00',
    readAt: '2024-05-20T10:32:00'
  },
  {
    id: 2,
    type: 'lembrete',
    title: 'Lembrete de Agendamento',
    message: 'Oi João! Lembrete: Luna tem agendamento amanhã (21/05) às 10h30 para consulta com Dr. Carlos. Nos vemos lá! 🐱',
    recipient: 'João Santos - joao@email.com',
    channel: 'email',
    status: 'enviado',
    sentAt: '2024-05-20T09:00:00'
  },
  {
    id: 3,
    type: 'promocao',
    title: 'Promoção Especial',
    message: 'Ana, Max está fazendo aniversário! 🎂 Aproveite 20% OFF em banho e tosa até 30/05. Agende já!',
    recipient: 'Ana Costa - (11) 99999-9012',
    channel: 'whatsapp',
    status: 'entregue',
    sentAt: '2024-05-19T14:00:00',
    readAt: '2024-05-19T14:15:00'
  },
  {
    id: 4,
    type: 'cobranca',
    title: 'Cobrança Pendente',
    message: 'Carlos, você tem um pagamento pendente de R$ 60,00 referente ao atendimento de Bella. Acesse o link para pagar.',
    recipient: 'Carlos Oliveira - (11) 99999-3456',
    channel: 'sms',
    status: 'falhado',
    sentAt: '2024-05-18T16:00:00'
  },
  {
    id: 5,
    type: 'sistema',
    title: 'Vacina em Atraso',
    message: 'Fernanda, a vacina antirrábica do Thor está em atraso. Agende uma consulta para regularizar. 💉',
    recipient: 'Fernanda Lima - fernanda@email.com',
    channel: 'email',
    status: 'pendente',
    scheduledFor: '2024-05-21T08:00:00'
  }
];

const templates: Template[] = [
  {
    id: 1,
    name: 'Confirmação de Agendamento',
    type: 'agendamento',
    subject: 'Agendamento Confirmado - {{petshop_name}}',
    content: 'Olá {{cliente_nome}}! Confirmamos seu agendamento para {{pet_nome}} no dia {{data}} às {{horario}}. Serviço: {{servico}} com {{funcionario}}. Até lá! 🐕',
    variables: ['cliente_nome', 'pet_nome', 'data', 'horario', 'servico', 'funcionario'],
    active: true
  },
  {
    id: 2,
    name: 'Lembrete 24h',
    type: 'lembrete',
    subject: 'Lembrete de Agendamento - {{petshop_name}}',
    content: 'Oi {{cliente_nome}}! Lembrete: {{pet_nome}} tem agendamento amanhã ({{data}}) às {{horario}} para {{servico}}. Nos vemos lá! {{emoji_pet}}',
    variables: ['cliente_nome', 'pet_nome', 'data', 'horario', 'servico', 'emoji_pet'],
    active: true
  },
  {
    id: 3,
    name: 'Aniversário do Pet',
    type: 'promocao',
    subject: 'Parabéns {{pet_nome}}! 🎂',
    content: '{{cliente_nome}}, {{pet_nome}} está fazendo aniversário! 🎂 Aproveite {{desconto}} OFF em banho e tosa até {{validade}}. Agende já!',
    variables: ['cliente_nome', 'pet_nome', 'desconto', 'validade'],
    active: true
  }
];

export function PetiumNotificacoes() {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('todos');
  const [statusFilter, setStatusFilter] = useState('todos');
  const [channelFilter, setChannelFilter] = useState('todos');
  const [showNewMessage, setShowNewMessage] = useState(false);
  const [showNewTemplate, setShowNewTemplate] = useState(false);

  const [newMessage, setNewMessage] = useState({
    type: 'agendamento',
    recipients: '',
    channel: 'whatsapp',
    subject: '',
    message: '',
    sendNow: true,
    scheduledDate: '',
    scheduledTime: ''
  });

  const [newTemplate, setNewTemplate] = useState({
    name: '',
    type: 'agendamento',
    subject: '',
    content: '',
    variables: [] as string[]
  });

  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = searchTerm === '' || 
      notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notification.recipient.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'todos' || notification.type === typeFilter;
    const matchesStatus = statusFilter === 'todos' || notification.status === statusFilter;
    const matchesChannel = channelFilter === 'todos' || notification.channel === channelFilter;
    
    return matchesSearch && matchesType && matchesStatus && matchesChannel;
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'agendamento': return 'bg-blue-100 text-blue-800';
      case 'lembrete': return 'bg-yellow-100 text-yellow-800';
      case 'promocao': return 'bg-green-100 text-green-800';
      case 'cobranca': return 'bg-red-100 text-red-800';
      case 'sistema': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'entregue': return 'bg-green-100 text-green-800';
      case 'enviado': return 'bg-blue-100 text-blue-800';
      case 'pendente': return 'bg-yellow-100 text-yellow-800';
      case 'falhado': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'whatsapp': return '📱';
      case 'sms': return '💬';
      case 'email': return '📧';
      case 'push': return '🔔';
      default: return '📨';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'entregue': return <CheckCircle className="h-4 w-4" />;
      case 'enviado': return <Send className="h-4 w-4" />;
      case 'pendente': return <Clock className="h-4 w-4" />;
      case 'falhado': return <AlertTriangle className="h-4 w-4" />;
      default: return null;
    }
  };

  const totalNotifications = notifications.length;
  const sentToday = notifications.filter(n => 
    new Date(n.sentAt).toDateString() === new Date().toDateString()
  ).length;
  const deliveryRate = (notifications.filter(n => n.status === 'entregue').length / totalNotifications * 100).toFixed(1);
  const pendingMessages = notifications.filter(n => n.status === 'pendente').length;

  const handleSendMessage = () => {
    console.log('Enviando mensagem:', newMessage);
    setShowNewMessage(false);
    setNewMessage({
      type: 'agendamento',
      recipients: '',
      channel: 'whatsapp',
      subject: '',
      message: '',
      sendNow: true,
      scheduledDate: '',
      scheduledTime: ''
    });
  };

  const handleSaveTemplate = () => {
    console.log('Salvando template:', newTemplate);
    setShowNewTemplate(false);
    setNewTemplate({
      name: '',
      type: 'agendamento',
      subject: '',
      content: '',
      variables: []
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Comunicação</h1>
          <p className="text-muted-foreground">Central de notificações e mensagens</p>
        </div>
        
        <div className="flex gap-2">
          <Dialog open={showNewTemplate} onOpenChange={setShowNewTemplate}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Novo Template
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Novo Template</DialogTitle>
                <DialogDescription>Criar um template de mensagem reutilizável</DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="templateName">Nome do Template</Label>
                  <Input
                    id="templateName"
                    placeholder="Ex: Confirmação de Agendamento"
                    value={newTemplate.name}
                    onChange={(e) => setNewTemplate(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="templateType">Tipo</Label>
                  <Select value={newTemplate.type} onValueChange={(value) => setNewTemplate(prev => ({ ...prev, type: value as any }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="agendamento">Agendamento</SelectItem>
                      <SelectItem value="lembrete">Lembrete</SelectItem>
                      <SelectItem value="promocao">Promoção</SelectItem>
                      <SelectItem value="cobranca">Cobrança</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="templateSubject">Assunto (E-mail)</Label>
                  <Input
                    id="templateSubject"
                    placeholder="Assunto do e-mail..."
                    value={newTemplate.subject}
                    onChange={(e) => setNewTemplate(prev => ({ ...prev, subject: e.target.value }))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="templateContent">Conteúdo da Mensagem</Label>
                  <Textarea
                    id="templateContent"
                    placeholder="Use {{variavel}} para campos dinâmicos..."
                    value={newTemplate.content}
                    onChange={(e) => setNewTemplate(prev => ({ ...prev, content: e.target.value }))}
                    rows={4}
                  />
                  <p className="text-xs text-muted-foreground">
                    Variáveis disponíveis: {{cliente_nome}}, {{pet_nome}}, {{data}}, {{horario}}, {{servico}}
                  </p>
                </div>
                
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setShowNewTemplate(false)} className="flex-1">
                    Cancelar
                  </Button>
                  <Button onClick={handleSaveTemplate} className="flex-1">
                    Salvar Template
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          
          <Dialog open={showNewMessage} onOpenChange={setShowNewMessage}>
            <DialogTrigger asChild>
              <Button>
                <Send className="h-4 w-4 mr-2" />
                Nova Mensagem
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Nova Mensagem</DialogTitle>
                <DialogDescription>Enviar mensagem personalizada</DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="messageType">Tipo</Label>
                    <Select value={newMessage.type} onValueChange={(value) => setNewMessage(prev => ({ ...prev, type: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="agendamento">Agendamento</SelectItem>
                        <SelectItem value="lembrete">Lembrete</SelectItem>
                        <SelectItem value="promocao">Promoção</SelectItem>
                        <SelectItem value="cobranca">Cobrança</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="messageChannel">Canal</Label>
                    <Select value={newMessage.channel} onValueChange={(value) => setNewMessage(prev => ({ ...prev, channel: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="whatsapp">WhatsApp</SelectItem>
                        <SelectItem value="sms">SMS</SelectItem>
                        <SelectItem value="email">E-mail</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="messageRecipients">Destinatários</Label>
                  <Textarea
                    id="messageRecipients"
                    placeholder="Digite os contatos separados por vírgula..."
                    value={newMessage.recipients}
                    onChange={(e) => setNewMessage(prev => ({ ...prev, recipients: e.target.value }))}
                    rows={2}
                  />
                </div>
                
                {newMessage.channel === 'email' && (
                  <div className="space-y-2">
                    <Label htmlFor="messageSubject">Assunto</Label>
                    <Input
                      id="messageSubject"
                      placeholder="Assunto do e-mail"
                      value={newMessage.subject}
                      onChange={(e) => setNewMessage(prev => ({ ...prev, subject: e.target.value }))}
                    />
                  </div>
                )}
                
                <div className="space-y-2">
                  <Label htmlFor="messageContent">Mensagem</Label>
                  <Textarea
                    id="messageContent"
                    placeholder="Digite sua mensagem..."
                    value={newMessage.message}
                    onChange={(e) => setNewMessage(prev => ({ ...prev, message: e.target.value }))}
                    rows={4}
                  />
                </div>
                
                <div className="flex items-center space-x-2">
                  <Switch
                    id="sendNow"
                    checked={newMessage.sendNow}
                    onCheckedChange={(checked) => setNewMessage(prev => ({ ...prev, sendNow: checked }))}
                  />
                  <Label htmlFor="sendNow">Enviar agora</Label>
                </div>
                
                {!newMessage.sendNow && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="scheduledDate">Data</Label>
                      <Input
                        id="scheduledDate"
                        type="date"
                        value={newMessage.scheduledDate}
                        onChange={(e) => setNewMessage(prev => ({ ...prev, scheduledDate: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="scheduledTime">Horário</Label>
                      <Input
                        id="scheduledTime"
                        type="time"
                        value={newMessage.scheduledTime}
                        onChange={(e) => setNewMessage(prev => ({ ...prev, scheduledTime: e.target.value }))}
                      />
                    </div>
                  </div>
                )}
                
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setShowNewMessage(false)} className="flex-1">
                    Cancelar
                  </Button>
                  <Button onClick={handleSendMessage} className="flex-1">
                    {newMessage.sendNow ? 'Enviar' : 'Agendar'}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total de Mensagens</p>
                <p className="text-2xl font-bold">{totalNotifications}</p>
              </div>
              <MessageSquare className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Enviadas Hoje</p>
                <p className="text-2xl font-bold">{sentToday}</p>
              </div>
              <Send className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Taxa de Entrega</p>
                <p className="text-2xl font-bold">{deliveryRate}%</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pendentes</p>
                <p className="text-2xl font-bold">{pendingMessages}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="messages" className="w-full">
        <TabsList>
          <TabsTrigger value="messages">Mensagens</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="settings">Configurações</TabsTrigger>
        </TabsList>
        
        <TabsContent value="messages" className="space-y-4">
          {/* Filtros */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Buscar mensagens..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos Tipos</SelectItem>
                    <SelectItem value="agendamento">Agendamento</SelectItem>
                    <SelectItem value="lembrete">Lembrete</SelectItem>
                    <SelectItem value="promocao">Promoção</SelectItem>
                    <SelectItem value="cobranca">Cobrança</SelectItem>
                    <SelectItem value="sistema">Sistema</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[120px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos Status</SelectItem>
                    <SelectItem value="entregue">Entregue</SelectItem>
                    <SelectItem value="enviado">Enviado</SelectItem>
                    <SelectItem value="pendente">Pendente</SelectItem>
                    <SelectItem value="falhado">Falhado</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={channelFilter} onValueChange={setChannelFilter}>
                  <SelectTrigger className="w-[120px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos Canais</SelectItem>
                    <SelectItem value="whatsapp">WhatsApp</SelectItem>
                    <SelectItem value="sms">SMS</SelectItem>
                    <SelectItem value="email">E-mail</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Lista de Mensagens */}
          <div className="space-y-4">
            {filteredNotifications.map((notification) => (
              <Card key={notification.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{getChannelIcon(notification.channel)}</div>
                        <div>
                          <h4 className="font-semibold">{notification.title}</h4>
                          <p className="text-sm text-muted-foreground">{notification.recipient}</p>
                        </div>
                      </div>
                      
                      <p className="text-sm bg-muted/50 p-3 rounded-lg">{notification.message}</p>
                      
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>Enviado: {new Date(notification.sentAt).toLocaleString('pt-BR')}</span>
                        {notification.readAt && (
                          <span>Lido: {new Date(notification.readAt).toLocaleString('pt-BR')}</span>
                        )}
                        {notification.scheduledFor && (
                          <span>Agendado: {new Date(notification.scheduledFor).toLocaleString('pt-BR')}</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Badge className={getTypeColor(notification.type)}>
                        {notification.type}
                      </Badge>
                      <Badge className={getStatusColor(notification.status)}>
                        <div className="flex items-center gap-1">
                          {getStatusIcon(notification.status)}
                          {notification.status}
                        </div>
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="templates" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Templates de Mensagem</CardTitle>
              <CardDescription>Modelos reutilizáveis para comunicação</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {templates.map((template) => (
                  <div key={template.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-semibold">{template.name}</h4>
                        <p className="text-sm text-muted-foreground">{template.subject}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getTypeColor(template.type)}>
                          {template.type}
                        </Badge>
                        <Switch checked={template.active} />
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <p className="text-sm bg-muted/50 p-3 rounded-lg mb-3">{template.content}</p>
                    
                    <div className="flex gap-2">
                      {template.variables.map((variable) => (
                        <Badge key={variable} variant="outline" className="text-xs">
                          {variable}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Configurações de Notificação</CardTitle>
              <CardDescription>Configure como e quando enviar notificações</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-semibold mb-4">Notificações Automáticas</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Confirmação de agendamento</p>
                      <p className="text-sm text-muted-foreground">Enviar automaticamente ao criar agendamento</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Lembrete 24h antes</p>
                      <p className="text-sm text-muted-foreground">Lembrar clientes um dia antes do agendamento</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Aniversário de pets</p>
                      <p className="text-sm text-muted-foreground">Parabenizar clientes no aniversário dos pets</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Vacinas em atraso</p>
                      <p className="text-sm text-muted-foreground">Alertar sobre vacinas vencidas</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Canais Preferidos</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">WhatsApp</p>
                      <p className="text-sm text-muted-foreground">Canal principal para comunicação</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">SMS</p>
                      <p className="text-sm text-muted-foreground">Backup quando WhatsApp não disponível</p>
                    </div>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">E-mail</p>
                      <p className="text-sm text-muted-foreground">Para comunicações formais</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Horários de Envio</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Das</Label>
                    <Input type="time" defaultValue="08:00" />
                  </div>
                  <div className="space-y-2">
                    <Label>Até</Label>
                    <Input type="time" defaultValue="20:00" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}