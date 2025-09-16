import React, { useState } from 'react';
import { 
  Building, 
  Clock, 
  Palette, 
  Shield, 
  Bell,
  Database,
  Smartphone,
  CreditCard,
  Save,
  Upload,
  Download,
  Eye,
  EyeOff
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';

export function PetiumConfiguracoes() {
  const [showApiKey, setShowApiKey] = useState(false);
  const [businessData, setBusinessData] = useState({
    name: 'Pet Care Premium',
    cnpj: '12.345.678/0001-90',
    address: 'Rua das Flores, 123 - Vila Madalena - São Paulo/SP',
    phone: '(11) 3456-7890',
    whatsapp: '(11) 99999-0000',
    email: 'contato@petcare.com',
    website: 'www.petcare.com'
  });

  const [workingHours, setWorkingHours] = useState({
    monday: { open: '08:00', close: '18:00', enabled: true },
    tuesday: { open: '08:00', close: '18:00', enabled: true },
    wednesday: { open: '08:00', close: '18:00', enabled: true },
    thursday: { open: '08:00', close: '18:00', enabled: true },
    friday: { open: '08:00', close: '18:00', enabled: true },
    saturday: { open: '08:00', close: '16:00', enabled: true },
    sunday: { open: '09:00', close: '14:00', enabled: false }
  });

  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    whatsapp: true,
    autoConfirm: true,
    reminder24h: true,
    birthdayAlert: true,
    stockAlert: true
  });

  const [integrations, setIntegrations] = useState({
    whatsappApi: {
      enabled: true,
      token: 'wapp_****************************',
      status: 'connected'
    },
    paymentGateway: {
      enabled: false,
      provider: '',
      status: 'disconnected'
    },
    emailService: {
      enabled: true,
      provider: 'SendGrid',
      status: 'connected'
    }
  });

  const weekDays = [
    { key: 'monday', label: 'Segunda-feira' },
    { key: 'tuesday', label: 'Terça-feira' },
    { key: 'wednesday', label: 'Quarta-feira' },
    { key: 'thursday', label: 'Quinta-feira' },
    { key: 'friday', label: 'Sexta-feira' },
    { key: 'saturday', label: 'Sábado' },
    { key: 'sunday', label: 'Domingo' }
  ];

  const handleSave = (section: string) => {
    console.log(`Salvando configurações de ${section}`);
    // Aqui salvaria as configurações no backend
  };

  const handleExportData = () => {
    console.log('Exportando dados do sistema');
    // Simular download de backup
  };

  const handleImportData = () => {
    console.log('Importando dados para o sistema');
    // Simular upload de backup
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Configurações</h1>
          <p className="text-muted-foreground">Personalize o sistema do seu petshop</p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExportData}>
            <Download className="h-4 w-4 mr-2" />
            Backup
          </Button>
          <Button variant="outline" onClick={handleImportData}>
            <Upload className="h-4 w-4 mr-2" />
            Restaurar
          </Button>
        </div>
      </div>

      <Tabs defaultValue="business" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="business">Empresa</TabsTrigger>
          <TabsTrigger value="schedule">Horários</TabsTrigger>
          <TabsTrigger value="notifications">Notificações</TabsTrigger>
          <TabsTrigger value="integrations">Integrações</TabsTrigger>
          <TabsTrigger value="system">Sistema</TabsTrigger>
        </TabsList>
        
        <TabsContent value="business" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5" />
                Dados da Empresa
              </CardTitle>
              <CardDescription>Informações básicas do seu petshop</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="businessName">Nome da Empresa</Label>
                  <Input
                    id="businessName"
                    value={businessData.name}
                    onChange={(e) => setBusinessData(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cnpj">CNPJ</Label>
                  <Input
                    id="cnpj"
                    value={businessData.cnpj}
                    onChange={(e) => setBusinessData(prev => ({ ...prev, cnpj: e.target.value }))}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="address">Endereço Completo</Label>
                <Textarea
                  id="address"
                  value={businessData.address}
                  onChange={(e) => setBusinessData(prev => ({ ...prev, address: e.target.value }))}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefone</Label>
                  <Input
                    id="phone"
                    value={businessData.phone}
                    onChange={(e) => setBusinessData(prev => ({ ...prev, phone: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="whatsapp">WhatsApp</Label>
                  <Input
                    id="whatsapp"
                    value={businessData.whatsapp}
                    onChange={(e) => setBusinessData(prev => ({ ...prev, whatsapp: e.target.value }))}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail</Label>
                  <Input
                    id="email"
                    type="email"
                    value={businessData.email}
                    onChange={(e) => setBusinessData(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Website</Label>
                  <Input
                    id="website"
                    value={businessData.website}
                    onChange={(e) => setBusinessData(prev => ({ ...prev, website: e.target.value }))}
                  />
                </div>
              </div>
              
              <div className="flex justify-end">
                <Button onClick={() => handleSave('business')}>
                  <Save className="h-4 w-4 mr-2" />
                  Salvar Dados da Empresa
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="schedule" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Horário de Funcionamento
              </CardTitle>
              <CardDescription>Configure os horários de atendimento</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {weekDays.map((day) => (
                <div key={day.key} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-32">
                      <p className="font-medium">{day.label}</p>
                    </div>
                    <Switch
                      checked={workingHours[day.key as keyof typeof workingHours].enabled}
                      onCheckedChange={(checked) =>
                        setWorkingHours(prev => ({
                          ...prev,
                          [day.key]: { ...prev[day.key as keyof typeof prev], enabled: checked }
                        }))
                      }
                    />
                  </div>
                  
                  {workingHours[day.key as keyof typeof workingHours].enabled && (
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Input
                          type="time"
                          value={workingHours[day.key as keyof typeof workingHours].open}
                          onChange={(e) =>
                            setWorkingHours(prev => ({
                              ...prev,
                              [day.key]: { ...prev[day.key as keyof typeof prev], open: e.target.value }
                            }))
                          }
                          className="w-24"
                        />
                        <span className="text-muted-foreground">às</span>
                        <Input
                          type="time"
                          value={workingHours[day.key as keyof typeof workingHours].close}
                          onChange={(e) =>
                            setWorkingHours(prev => ({
                              ...prev,
                              [day.key]: { ...prev[day.key as keyof typeof prev], close: e.target.value }
                            }))
                          }
                          className="w-24"
                        />
                      </div>
                    </div>
                  )}
                  
                  {!workingHours[day.key as keyof typeof workingHours].enabled && (
                    <Badge variant="secondary">Fechado</Badge>
                  )}
                </div>
              ))}
              
              <Separator />
              
              <div className="space-y-4">
                <h4 className="font-semibold">Configurações de Agendamento</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="slotDuration">Duração dos slots (minutos)</Label>
                    <Select defaultValue="30">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15">15 minutos</SelectItem>
                        <SelectItem value="30">30 minutos</SelectItem>
                        <SelectItem value="60">60 minutos</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="advanceBooking">Agendamento antecipado (dias)</Label>
                    <Select defaultValue="30">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="7">7 dias</SelectItem>
                        <SelectItem value="15">15 dias</SelectItem>
                        <SelectItem value="30">30 dias</SelectItem>
                        <SelectItem value="60">60 dias</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end">
                <Button onClick={() => handleSave('schedule')}>
                  <Save className="h-4 w-4 mr-2" />
                  Salvar Horários
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Configurações de Notificação
              </CardTitle>
              <CardDescription>Gerencie como e quando receber notificações</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-semibold mb-4">Canais de Notificação</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">E-mail</p>
                      <p className="text-sm text-muted-foreground">Receber notificações por e-mail</p>
                    </div>
                    <Switch
                      checked={notifications.email}
                      onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, email: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Push (Navegador)</p>
                      <p className="text-sm text-muted-foreground">Notificações do navegador</p>
                    </div>
                    <Switch
                      checked={notifications.push}
                      onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, push: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">SMS</p>
                      <p className="text-sm text-muted-foreground">Mensagens de texto</p>
                    </div>
                    <Switch
                      checked={notifications.sms}
                      onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, sms: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">WhatsApp</p>
                      <p className="text-sm text-muted-foreground">Mensagens via WhatsApp</p>
                    </div>
                    <Switch
                      checked={notifications.whatsapp}
                      onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, whatsapp: checked }))}
                    />
                  </div>
                </div>
              </div>
              
              <Separator />
              
              <div>
                <h4 className="font-semibold mb-4">Notificações Automáticas</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Confirmação automática</p>
                      <p className="text-sm text-muted-foreground">Confirmar agendamentos automaticamente</p>
                    </div>
                    <Switch
                      checked={notifications.autoConfirm}
                      onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, autoConfirm: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Lembrete 24h</p>
                      <p className="text-sm text-muted-foreground">Lembrar clientes um dia antes</p>
                    </div>
                    <Switch
                      checked={notifications.reminder24h}
                      onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, reminder24h: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Aniversário de pets</p>
                      <p className="text-sm text-muted-foreground">Parabenizar no aniversário dos pets</p>
                    </div>
                    <Switch
                      checked={notifications.birthdayAlert}
                      onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, birthdayAlert: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Alerta de estoque</p>
                      <p className="text-sm text-muted-foreground">Avisar quando estoque estiver baixo</p>
                    </div>
                    <Switch
                      checked={notifications.stockAlert}
                      onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, stockAlert: checked }))}
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end">
                <Button onClick={() => handleSave('notifications')}>
                  <Save className="h-4 w-4 mr-2" />
                  Salvar Notificações
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="integrations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="h-5 w-5" />
                Integrações
              </CardTitle>
              <CardDescription>Conecte com serviços externos</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* WhatsApp API */}
              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <span className="text-xl">📱</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">WhatsApp Business API</h4>
                      <p className="text-sm text-muted-foreground">Envio de mensagens automáticas</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={integrations.whatsappApi.status === 'connected' ? 'default' : 'secondary'}>
                      {integrations.whatsappApi.status === 'connected' ? 'Conectado' : 'Desconectado'}
                    </Badge>
                    <Switch checked={integrations.whatsappApi.enabled} />
                  </div>
                </div>
                
                {integrations.whatsappApi.enabled && (
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label>Token da API</Label>
                      <div className="flex gap-2">
                        <Input
                          type={showApiKey ? "text" : "password"}
                          value={integrations.whatsappApi.token}
                          readOnly
                          className="flex-1"
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setShowApiKey(!showApiKey)}
                        >
                          {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Testar Conexão
                    </Button>
                  </div>
                )}
              </div>
              
              {/* Gateway de Pagamento */}
              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <CreditCard className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Gateway de Pagamento</h4>
                      <p className="text-sm text-muted-foreground">Processamento de pagamentos online</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">Desconectado</Badge>
                    <Switch checked={integrations.paymentGateway.enabled} />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="space-y-2">
                    <Label>Provedor</Label>
                    <Select value={integrations.paymentGateway.provider}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione um provedor" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mercadopago">Mercado Pago</SelectItem>
                        <SelectItem value="pagseguro">PagSeguro</SelectItem>
                        <SelectItem value="stripe">Stripe</SelectItem>
                        <SelectItem value="paypal">PayPal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button variant="outline" size="sm">
                    Configurar
                  </Button>
                </div>
              </div>
              
              {/* Serviço de E-mail */}
              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <span className="text-xl">📧</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">Serviço de E-mail</h4>
                      <p className="text-sm text-muted-foreground">Envio de e-mails transacionais</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="default">Conectado</Badge>
                    <Switch checked={integrations.emailService.enabled} />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="space-y-2">
                    <Label>Provedor: {integrations.emailService.provider}</Label>
                    <p className="text-sm text-muted-foreground">
                      Configurado e funcionando normalmente
                    </p>
                  </div>
                  <Button variant="outline" size="sm">
                    Enviar E-mail de Teste
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-end">
                <Button onClick={() => handleSave('integrations')}>
                  <Save className="h-4 w-4 mr-2" />
                  Salvar Integrações
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="system" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Sistema
              </CardTitle>
              <CardDescription>Configurações gerais e manutenção</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-semibold mb-4">Backup e Segurança</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">Backup Automático</p>
                      <p className="text-sm text-muted-foreground">Backup diário dos dados às 2h da manhã</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">Último Backup</p>
                      <p className="text-sm text-muted-foreground">Hoje às 02:00 - 2.3 MB</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={handleExportData}>
                      <Download className="h-4 w-4 mr-2" />
                      Baixar
                    </Button>
                  </div>
                </div>
              </div>
              
              <Separator />
              
              <div>
                <h4 className="font-semibold mb-4">Informações do Sistema</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground">Versão do Sistema</p>
                    <p className="font-semibold">PETIUM v2.1.0</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground">Última Atualização</p>
                    <p className="font-semibold">15/05/2024</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground">Uso do Banco</p>
                    <p className="font-semibold">156 MB / 2 GB</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground">Tempo Online</p>
                    <p className="font-semibold">15 dias, 6h</p>
                  </div>
                </div>
              </div>
              
              <Separator />
              
              <div>
                <h4 className="font-semibold mb-4">Manutenção</h4>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <Database className="h-4 w-4 mr-2" />
                    Otimizar Banco de Dados
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Shield className="h-4 w-4 mr-2" />
                    Verificar Integridade dos Dados
                  </Button>
                  <Button variant="destructive" className="w-full justify-start">
                    <Database className="h-4 w-4 mr-2" />
                    Resetar Configurações (Cuidado!)
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}