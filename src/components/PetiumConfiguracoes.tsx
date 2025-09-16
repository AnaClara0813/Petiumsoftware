import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Settings, 
  User, 
  Bell, 
  Palette, 
  Shield, 
  Smartphone,
  Mail,
  MessageSquare,
  Key,
  Database,
  CreditCard,
  Zap,
  Download,
  Upload,
  Trash2,
  Eye,
  EyeOff,
  Plus,
  Calendar
} from 'lucide-react';
import { PetiumMascot } from './PetiumMascot';

export function PetiumConfiguracoes() {
  const [activeTab, setActiveTab] = useState('perfil');
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    whatsapp: true
  });
  const [mascotPersonality, setMascotPersonality] = useState('friendly');
  const [showPassword, setShowPassword] = useState(false);
  const [showMascotReaction, setShowMascotReaction] = useState(false);

  const handleSaveSettings = () => {
    setShowMascotReaction(true);
    setTimeout(() => setShowMascotReaction(false), 3000);
  };

  const mascotPersonalities = [
    { id: 'friendly', name: 'Amigável', description: 'Mascote alegre e motivador' },
    { id: 'professional', name: 'Profissional', description: 'Foco em produtividade e metas' },
    { id: 'playful', name: 'Brincalhão', description: 'Interações divertidas e dinâmicas' },
    { id: 'calm', name: 'Calmo', description: 'Orientações tranquilas e zen' }
  ];

  return (
    <div className="space-y-6" role="main" aria-label="Configurações do Sistema">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold">⚙️ Configurações</h1>
          <p className="text-muted-foreground mt-2">
            Personalize sua experiência PETIUM
          </p>
        </div>

        <div className="flex items-center gap-4">
          <PetiumMascot 
            variant={showMascotReaction ? "celebrating" : "happy"} 
            size="small"
            message={showMascotReaction ? "🎉 Configurações salvas com sucesso!" : "Vamos personalizar tudo do seu jeito!"}
            animate={showMascotReaction}
          />
          <Button 
            onClick={handleSaveSettings}
            className="bg-gradient-to-r from-primary to-accent-copper"
          >
            Salvar Alterações
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-4xl grid-cols-6">
          <TabsTrigger value="perfil" className="flex items-center gap-2">
            <User className="w-4 h-4" />
            Perfil
          </TabsTrigger>
          <TabsTrigger value="aparencia" className="flex items-center gap-2">
            <Palette className="w-4 h-4" />
            Aparência
          </TabsTrigger>
          <TabsTrigger value="notificacoes" className="flex items-center gap-2">
            <Bell className="w-4 h-4" />
            Notificações
          </TabsTrigger>
          <TabsTrigger value="seguranca" className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Segurança
          </TabsTrigger>
          <TabsTrigger value="integracao" className="flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Integrações
          </TabsTrigger>
          <TabsTrigger value="sistema" className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Sistema
          </TabsTrigger>
        </TabsList>

        <TabsContent value="perfil" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Informações Pessoais</CardTitle>
                <CardDescription>
                  Gerencie seus dados pessoais e de contato
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                  <Avatar className="w-20 h-20">
                    <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150" />
                    <AvatarFallback className="bg-primary/10 text-primary text-xl">
                      JS
                    </AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <Button variant="outline" size="sm">
                      <Upload className="w-4 h-4 mr-2" />
                      Alterar Foto
                    </Button>
                    <Button variant="outline" size="sm" className="ml-2">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Remover
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Nome</Label>
                    <Input id="firstName" defaultValue="João" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Sobrenome</Label>
                    <Input id="lastName" defaultValue="Silva" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">E-mail</Label>
                  <Input id="email" type="email" defaultValue="joao.silva@petshop.com" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Telefone</Label>
                  <Input id="phone" defaultValue="(11) 99999-9999" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="petshopName">Nome do Petshop</Label>
                  <Input id="petshopName" defaultValue="PetShop Amor Animal" />
                </div>
              </CardContent>
            </Card>

            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Preferências do Mascote</CardTitle>
                <CardDescription>
                  Customize a personalidade dos mascotes Rex
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mascotPersonalities.map((personality) => (
                  <div 
                    key={personality.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      mascotPersonality === personality.id 
                        ? 'border-primary bg-primary/5' 
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => setMascotPersonality(personality.id)}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded-full border-2 ${
                        mascotPersonality === personality.id 
                          ? 'border-primary bg-primary' 
                          : 'border-muted-foreground'
                      }`}>
                        {mascotPersonality === personality.id && (
                          <div className="w-full h-full rounded-full bg-white scale-50" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{personality.name}</p>
                        <p className="text-sm text-muted-foreground">{personality.description}</p>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="mt-6 p-4 bg-accent/20 rounded-lg">
                  <div className="flex items-center gap-3">
                    <PetiumMascot variant="happy" size="small" />
                    <div>
                      <p className="font-medium">Prévia do Mascote</p>
                      <p className="text-sm text-muted-foreground">
                        {mascotPersonalities.find(p => p.id === mascotPersonality)?.description}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="aparencia" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Tema e Cores</CardTitle>
                <CardDescription>
                  Personalize a aparência do sistema
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="darkMode">Modo Escuro</Label>
                    <p className="text-sm text-muted-foreground">
                      Interface otimizada para ambientes com pouca luz
                    </p>
                  </div>
                  <Switch 
                    id="darkMode"
                    checked={darkMode}
                    onCheckedChange={setDarkMode}
                  />
                </div>

                <div className="space-y-3">
                  <Label>Tema de Cores</Label>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 border rounded-lg cursor-pointer hover:border-primary transition-colors">
                      <div className="flex gap-2 mb-2">
                        <div className="w-4 h-4 bg-primary rounded-full" />
                        <div className="w-4 h-4 bg-secondary rounded-full" />
                        <div className="w-4 h-4 bg-accent rounded-full" />
                      </div>
                      <p className="text-xs font-medium">PETIUM Classic</p>
                    </div>
                    <div className="p-3 border rounded-lg cursor-pointer hover:border-primary transition-colors opacity-50">
                      <div className="flex gap-2 mb-2">
                        <div className="w-4 h-4 bg-blue-500 rounded-full" />
                        <div className="w-4 h-4 bg-cyan-500 rounded-full" />
                        <div className="w-4 h-4 bg-indigo-500 rounded-full" />
                      </div>
                      <p className="text-xs font-medium">Ocean Blue</p>
                      <Badge variant="secondary" className="text-xs mt-1">Em breve</Badge>
                    </div>
                    <div className="p-3 border rounded-lg cursor-pointer hover:border-primary transition-colors opacity-50">
                      <div className="flex gap-2 mb-2">
                        <div className="w-4 h-4 bg-emerald-500 rounded-full" />
                        <div className="w-4 h-4 bg-teal-500 rounded-full" />
                        <div className="w-4 h-4 bg-green-500 rounded-full" />
                      </div>
                      <p className="text-xs font-medium">Forest Green</p>
                      <Badge variant="secondary" className="text-xs mt-1">Em breve</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Layout e Densidade</CardTitle>
                <CardDescription>
                  Ajuste a disposição dos elementos
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label>Densidade da Interface</Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <input type="radio" id="compact" name="density" value="compact" />
                      <Label htmlFor="compact" className="flex-1">
                        Compacta - Mais informações na tela
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input type="radio" id="comfortable" name="density" value="comfortable" defaultChecked />
                      <Label htmlFor="comfortable" className="flex-1">
                        Confortável - Balanceada (recomendada)
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input type="radio" id="spacious" name="density" value="spacious" />
                      <Label htmlFor="spacious" className="flex-1">
                        Espaçosa - Mais respiração visual
                      </Label>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Animações</Label>
                    <p className="text-sm text-muted-foreground">
                      Efeitos visuais e transições
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Sons do Sistema</Label>
                    <p className="text-sm text-muted-foreground">
                      Feedback sonoro para ações
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="notificacoes" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Canais de Notificação</CardTitle>
                <CardDescription>
                  Configure como deseja receber alertas
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <Label>E-mail</Label>
                      <p className="text-sm text-muted-foreground">
                        Resumos e alertas importantes
                      </p>
                    </div>
                  </div>
                  <Switch 
                    checked={notifications.email}
                    onCheckedChange={(checked) => 
                      setNotifications(prev => ({ ...prev, email: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <Label>Push Notifications</Label>
                      <p className="text-sm text-muted-foreground">
                        Alertas em tempo real no navegador
                      </p>
                    </div>
                  </div>
                  <Switch 
                    checked={notifications.push}
                    onCheckedChange={(checked) => 
                      setNotifications(prev => ({ ...prev, push: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <Label>SMS</Label>
                      <p className="text-sm text-muted-foreground">
                        Mensagens de texto para urgências
                      </p>
                    </div>
                  </div>
                  <Switch 
                    checked={notifications.sms}
                    onCheckedChange={(checked) => 
                      setNotifications(prev => ({ ...prev, sms: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-5 h-5 text-green-600" />
                    <div>
                      <Label>WhatsApp</Label>
                      <p className="text-sm text-muted-foreground">
                        Alertas via WhatsApp Business
                      </p>
                    </div>
                  </div>
                  <Switch 
                    checked={notifications.whatsapp}
                    onCheckedChange={(checked) => 
                      setNotifications(prev => ({ ...prev, whatsapp: checked }))
                    }
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Tipos de Alerta</CardTitle>
                <CardDescription>
                  Escolha o que deseja ser notificado
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { id: 'appointments', label: 'Novos Agendamentos', default: true },
                  { id: 'reminders', label: 'Lembretes de Serviços', default: true },
                  { id: 'payments', label: 'Pagamentos Recebidos', default: true },
                  { id: 'birthdays', label: 'Aniversários de Pets', default: true },
                  { id: 'goals', label: 'Metas Alcançadas', default: true },
                  { id: 'marketing', label: 'Dicas e Novidades', default: false },
                  { id: 'system', label: 'Atualizações do Sistema', default: false }
                ].map((item) => (
                  <div key={item.id} className="flex items-center justify-between">
                    <Label htmlFor={item.id}>{item.label}</Label>
                    <Switch id={item.id} defaultChecked={item.default} />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="seguranca" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Autenticação</CardTitle>
                <CardDescription>
                  Gerencie sua senha e métodos de acesso
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Senha Atual</Label>
                  <div className="relative">
                    <Input 
                      id="currentPassword" 
                      type={showPassword ? "text" : "password"}
                      placeholder="Digite sua senha atual"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="newPassword">Nova Senha</Label>
                  <Input id="newPassword" type="password" placeholder="Digite a nova senha" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirmar Nova Senha</Label>
                  <Input id="confirmPassword" type="password" placeholder="Confirme a nova senha" />
                </div>

                <Button className="w-full">
                  <Key className="w-4 h-4 mr-2" />
                  Alterar Senha
                </Button>

                <div className="p-4 bg-accent/20 rounded-lg">
                  <h4 className="font-medium mb-2">Dicas de Segurança</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Use pelo menos 8 caracteres</li>
                    <li>• Combine letras, números e símbolos</li>
                    <li>• Evite informações pessoais</li>
                    <li>• Não reutilize senhas</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Sessões Ativas</CardTitle>
                <CardDescription>
                  Monitore seus acessos e dispositivos
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      <div>
                        <p className="font-medium">Chrome - Windows</p>
                        <p className="text-sm text-muted-foreground">São Paulo, SP - Agora</p>
                      </div>
                    </div>
                    <Badge variant="secondary">Atual</Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-gray-400 rounded-full" />
                      <div>
                        <p className="font-medium">Safari - iPhone</p>
                        <p className="text-sm text-muted-foreground">São Paulo, SP - 2h atrás</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Encerrar</Button>
                  </div>
                </div>

                <Button variant="outline" className="w-full">
                  Encerrar Todas as Outras Sessões
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="integracao" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Integrações Disponíveis</CardTitle>
                <CardDescription>
                  Conecte o PETIUM com suas ferramentas favoritas
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { 
                    name: 'WhatsApp Business', 
                    description: 'Envio automático de lembretes',
                    connected: false,
                    icon: MessageSquare,
                    color: 'text-green-600'
                  },
                  { 
                    name: 'Mercado Pago', 
                    description: 'Pagamentos online integrados',
                    connected: true,
                    icon: CreditCard,
                    color: 'text-blue-600'
                  },
                  { 
                    name: 'Google Calendar', 
                    description: 'Sincronização de agenda',
                    connected: false,
                    icon: Calendar,
                    color: 'text-red-600'
                  },
                  { 
                    name: 'Mailchimp', 
                    description: 'Marketing por e-mail',
                    connected: false,
                    icon: Mail,
                    color: 'text-yellow-600'
                  }
                ].map((integration, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <integration.icon className={`w-6 h-6 ${integration.color}`} />
                      <div>
                        <p className="font-medium">{integration.name}</p>
                        <p className="text-sm text-muted-foreground">{integration.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {integration.connected && (
                        <Badge variant="secondary" className="text-green-600">
                          Conectado
                        </Badge>
                      )}
                      <Button 
                        variant={integration.connected ? "outline" : "default"} 
                        size="sm"
                      >
                        {integration.connected ? 'Configurar' : 'Conectar'}
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="petium-card">
              <CardHeader>
                <CardTitle>API e Webhooks</CardTitle>
                <CardDescription>
                  Para desenvolvedores e integrações avançadas
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-medium mb-2">Chave da API</h4>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 p-2 bg-background rounded text-sm font-mono">
                      pk_live_****************************
                    </code>
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-medium">Webhooks Configurados</h4>
                  <div className="text-sm text-muted-foreground text-center py-8">
                    Nenhum webhook configurado ainda
                  </div>
                  <Button variant="outline" className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Adicionar Webhook
                  </Button>
                </div>

                <div className="pt-4 border-t">
                  <Button variant="outline" className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    Documentação da API
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sistema" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Backup e Restauração</CardTitle>
                <CardDescription>
                  Proteja seus dados importantes
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Backup Automático</Label>
                    <p className="text-sm text-muted-foreground">
                      Backup diário dos seus dados
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="space-y-3">
                  <Label>Último Backup</Label>
                  <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Database className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-medium text-green-800 dark:text-green-200">
                        Hoje às 03:00 - Sucesso
                      </span>
                    </div>
                    <p className="text-xs text-green-600 mt-1">
                      Todos os dados foram salvos com segurança
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1">
                    <Download className="w-4 h-4 mr-2" />
                    Baixar Backup
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Upload className="w-4 h-4 mr-2" />
                    Restaurar
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Informações do Sistema</CardTitle>
                <CardDescription>
                  Versão e status da aplicação
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-muted-foreground">Versão</Label>
                    <p className="font-medium">PETIUM v2.1.0</p>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Status</Label>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      <span className="text-sm font-medium text-green-600">Online</span>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Uptime</Label>
                    <p className="font-medium">99.9%</p>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Servidor</Label>
                    <p className="font-medium">São Paulo</p>
                  </div>
                </div>

                <div className="pt-4 border-t space-y-3">
                  <Button variant="outline" className="w-full">
                    Verificar Atualizações
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    Logs do Sistema
                  </Button>
                  <Button variant="destructive" className="w-full">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Limpar Cache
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