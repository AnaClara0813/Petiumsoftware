import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Switch } from './ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Bell, 
  BellRing, 
  Calendar, 
  Heart, 
  DollarSign, 
  Star,
  CheckCircle,
  Clock,
  AlertTriangle,
  Gift,
  MessageCircle,
  Trash2,
  Settings,
  Filter,
  Check
} from 'lucide-react';
import { PetiumMascot } from './PetiumMascot';

interface Notificacao {
  id: string;
  tipo: 'agendamento' | 'pagamento' | 'aniversario' | 'meta' | 'lembrete' | 'sistema';
  titulo: string;
  descricao: string;
  tempo: string;
  lida: boolean;
  prioridade: 'baixa' | 'media' | 'alta';
  acao?: {
    texto: string;
    link: string;
  };
  avatar?: string;
}

export function PetiumNotificacoes() {
  const [activeTab, setActiveTab] = useState('todas');
  const [notificacoes, setNotificacoes] = useState<Notificacao[]>([
    {
      id: '1',
      tipo: 'agendamento',
      titulo: 'Novo agendamento confirmado',
      descricao: 'Banho e Tosa para Bella - Maria Silva às 14:00',
      tempo: '5 min',
      lida: false,
      prioridade: 'alta',
      acao: { texto: 'Ver agenda', link: '/agenda' },
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150'
    },
    {
      id: '2',
      tipo: 'aniversario',
      titulo: '🎂 Aniversário do Max!',
      descricao: 'O pet do cliente João Santos faz 3 anos hoje',
      tempo: '1 hora',
      lida: false,
      prioridade: 'media',
      acao: { texto: 'Enviar parabéns', link: '/clientes' }
    },
    {
      id: '3',
      tipo: 'pagamento',
      titulo: 'Pagamento recebido',
      descricao: 'R$ 120,00 - Serviço realizado para Ana Costa',
      tempo: '2 horas',
      lida: true,
      prioridade: 'media'
    },
    {
      id: '4',
      tipo: 'meta',
      titulo: '🏆 Meta mensal atingida!',
      descricao: 'Parabéns! Você alcançou 100% da meta de receita',
      tempo: '1 dia',
      lida: false,
      prioridade: 'alta',
      acao: { texto: 'Ver relatório', link: '/relatorios' }
    },
    {
      id: '5',
      tipo: 'lembrete',
      titulo: 'Lembrete: Consulta às 16:00',
      descricao: 'Consulta veterinária agendada para Lucky',
      tempo: '2 dias',
      lida: true,
      prioridade: 'media'
    },
    {
      id: '6',
      tipo: 'sistema',
      titulo: 'Atualização disponível',
      descricao: 'Nova versão do PETIUM com melhorias de performance',
      tempo: '3 dias',
      lida: false,
      prioridade: 'baixa',
      acao: { texto: 'Atualizar', link: '/configuracoes' }
    }
  ]);

  const naoLidas = notificacoes.filter(n => !n.lida).length;

  const marcarComoLida = (id: string) => {
    setNotificacoes(prev => 
      prev.map(n => n.id === id ? { ...n, lida: true } : n)
    );
  };

  const marcarTodasComoLidas = () => {
    setNotificacoes(prev => prev.map(n => ({ ...n, lida: true })));
  };

  const excluirNotificacao = (id: string) => {
    setNotificacoes(prev => prev.filter(n => n.id !== id));
  };

  const getIconeNotificacao = (tipo: string) => {
    switch (tipo) {
      case 'agendamento': return Calendar;
      case 'aniversario': return Gift;
      case 'pagamento': return DollarSign;
      case 'meta': return Star;
      case 'lembrete': return Clock;
      case 'sistema': return Settings;
      default: return Bell;
    }
  };

  const getCorPrioridade = (prioridade: string) => {
    switch (prioridade) {
      case 'alta': return 'border-l-red-500';
      case 'media': return 'border-l-yellow-500';
      case 'baixa': return 'border-l-green-500';
      default: return 'border-l-gray-300';
    }
  };

  const getCorTipo = (tipo: string) => {
    switch (tipo) {
      case 'agendamento': return 'text-blue-600 bg-blue-50 dark:bg-blue-900/20';
      case 'aniversario': return 'text-pink-600 bg-pink-50 dark:bg-pink-900/20';
      case 'pagamento': return 'text-green-600 bg-green-50 dark:bg-green-900/20';
      case 'meta': return 'text-purple-600 bg-purple-50 dark:bg-purple-900/20';
      case 'lembrete': return 'text-orange-600 bg-orange-50 dark:bg-orange-900/20';
      case 'sistema': return 'text-gray-600 bg-gray-50 dark:bg-gray-900/20';
      default: return 'text-gray-600 bg-gray-50 dark:bg-gray-900/20';
    }
  };

  const filtrarNotificacoes = (filtro: string) => {
    switch (filtro) {
      case 'nao-lidas':
        return notificacoes.filter(n => !n.lida);
      case 'importantes':
        return notificacoes.filter(n => n.prioridade === 'alta');
      case 'agendamentos':
        return notificacoes.filter(n => n.tipo === 'agendamento');
      case 'pagamentos':
        return notificacoes.filter(n => n.tipo === 'pagamento');
      default:
        return notificacoes;
    }
  };

  const notificacoesFiltradas = filtrarNotificacoes(activeTab);

  return (
    <div className="space-y-6" role="main" aria-label="Central de Notificações">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="font-heading text-3xl font-bold">🔔 Central de Notificações</h1>
            {naoLidas > 0 && (
              <Badge variant="destructive" className="animate-pulse">
                {naoLidas} nova{naoLidas > 1 ? 's' : ''}
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground mt-2">
            Mantenha-se atualizado com tudo que acontece no seu petshop
          </p>
        </div>

        <div className="flex items-center gap-4">
          <PetiumMascot 
            variant="happy" 
            size="small"
            message={naoLidas > 0 ? 
              `Você tem ${naoLidas} notificação${naoLidas > 1 ? 'ões' : ''} nova${naoLidas > 1 ? 's' : ''}!` : 
              "Tudo em dia! Sem notificações pendentes."
            }
          />
          {naoLidas > 0 && (
            <Button 
              variant="outline" 
              onClick={marcarTodasComoLidas}
              className="hidden md:flex"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Marcar todas como lidas
            </Button>
          )}
        </div>
      </div>

      {/* Resumo rápido */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="petium-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <BellRing className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-xl font-bold">{naoLidas}</p>
                <p className="text-sm text-muted-foreground">Não lidas</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="petium-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xl font-bold">
                  {notificacoes.filter(n => n.tipo === 'agendamento').length}
                </p>
                <p className="text-sm text-muted-foreground">Agendamentos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="petium-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-pink-50 dark:bg-pink-900/20 rounded-lg">
                <Gift className="w-5 h-5 text-pink-600" />
              </div>
              <div>
                <p className="text-xl font-bold">
                  {notificacoes.filter(n => n.tipo === 'aniversario').length}
                </p>
                <p className="text-sm text-muted-foreground">Aniversários</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="petium-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <Star className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-xl font-bold">
                  {notificacoes.filter(n => n.tipo === 'meta').length}
                </p>
                <p className="text-sm text-muted-foreground">Conquistas</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Configurações rápidas */}
      <Card className="petium-card">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="font-medium">Configurações de Notificação</h3>
              <p className="text-sm text-muted-foreground">
                Personalize como você deseja receber alertas
              </p>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Switch defaultChecked />
                <span className="text-sm">Push</span>
              </div>
              <div className="flex items-center gap-2">
                <Switch defaultChecked />
                <span className="text-sm">E-mail</span>
              </div>
              <div className="flex items-center gap-2">
                <Switch />
                <span className="text-sm">SMS</span>
              </div>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Configurar
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs de Notificações */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="flex items-center justify-between">
          <TabsList className="grid w-full max-w-2xl grid-cols-5">
            <TabsTrigger value="todas">Todas</TabsTrigger>
            <TabsTrigger value="nao-lidas" className="relative">
              Não lidas
              {naoLidas > 0 && (
                <Badge variant="destructive" className="absolute -top-2 -right-2 px-1 py-0 text-xs">
                  {naoLidas}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="importantes">Importantes</TabsTrigger>
            <TabsTrigger value="agendamentos">Agenda</TabsTrigger>
            <TabsTrigger value="pagamentos">Pagamentos</TabsTrigger>
          </TabsList>

          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filtros
            </Button>
            {naoLidas > 0 && (
              <Button variant="outline" size="sm" onClick={marcarTodasComoLidas}>
                <Check className="w-4 h-4 mr-2" />
                Marcar todas
              </Button>
            )}
          </div>
        </div>

        <TabsContent value={activeTab} className="space-y-4">
          {notificacoesFiltradas.length === 0 ? (
            <Card className="petium-card">
              <CardContent className="p-12 text-center">
                <Bell className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-medium text-lg mb-2">Nenhuma notificação</h3>
                <p className="text-muted-foreground">
                  {activeTab === 'nao-lidas' 
                    ? 'Parabéns! Você está em dia com todas as notificações.'
                    : 'Não há notificações para este filtro.'
                  }
                </p>
                <div className="mt-4">
                  <PetiumMascot 
                    variant="happy" 
                    size="small"
                    message="Tudo tranquilo por aqui! 😊"
                  />
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {notificacoesFiltradas.map((notificacao) => {
                const IconeNotificacao = getIconeNotificacao(notificacao.tipo);
                
                return (
                  <Card 
                    key={notificacao.id} 
                    className={`petium-card border-l-4 ${getCorPrioridade(notificacao.prioridade)} ${
                      !notificacao.lida ? 'bg-accent/20' : ''
                    } hover:shadow-md transition-all duration-200`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className={`p-2 rounded-lg ${getCorTipo(notificacao.tipo)}`}>
                          <IconeNotificacao className="w-5 h-5" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className={`font-medium ${!notificacao.lida ? 'text-foreground' : 'text-muted-foreground'}`}>
                                  {notificacao.titulo}
                                </h4>
                                {!notificacao.lida && (
                                  <div className="w-2 h-2 bg-primary rounded-full" />
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground mb-2">
                                {notificacao.descricao}
                              </p>
                              <div className="flex items-center gap-4">
                                <span className="text-xs text-muted-foreground flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {notificacao.tempo} atrás
                                </span>
                                <Badge variant="outline" className="text-xs">
                                  {notificacao.tipo}
                                </Badge>
                              </div>
                            </div>

                            {notificacao.avatar && (
                              <Avatar className="w-10 h-10">
                                <AvatarImage src={notificacao.avatar} />
                                <AvatarFallback>
                                  {notificacao.titulo.split(' ')[0][0]}
                                </AvatarFallback>
                              </Avatar>
                            )}
                          </div>

                          <div className="flex items-center justify-between mt-4">
                            <div className="flex gap-2">
                              {notificacao.acao && (
                                <Button size="sm" variant="outline">
                                  {notificacao.acao.texto}
                                </Button>
                              )}
                              {!notificacao.lida && (
                                <Button 
                                  size="sm" 
                                  variant="ghost"
                                  onClick={() => marcarComoLida(notificacao.id)}
                                >
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  Marcar como lida
                                </Button>
                              )}
                            </div>

                            <Button 
                              size="sm" 
                              variant="ghost"
                              onClick={() => excluirNotificacao(notificacao.id)}
                              className="text-muted-foreground hover:text-destructive"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}