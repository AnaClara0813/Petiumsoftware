import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  Heart, 
  Phone, 
  Mail, 
  Calendar,
  Star,
  Gift,
  MapPin,
  Cake,
  MessageCircle
} from 'lucide-react';
import { PetiumMascot } from './PetiumMascot';

interface Cliente {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  endereco: string;
  pets: string[];
  ultimaVisita: string;
  proximoAgendamento?: string;
  pontosFidelidade: number;
  nivel: 'Bronze' | 'Prata' | 'Ouro' | 'Diamante';
  aniversario: string;
  preferencias: string[];
  totalGasto: number;
  avatar?: string;
}

export function PetiumClientes() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCliente, setSelectedCliente] = useState<Cliente | null>(null);
  const [activeTab, setActiveTab] = useState('todos');
  const [showBirthdayAlert, setShowBirthdayAlert] = useState(false);

  const clientes: Cliente[] = [
    {
      id: '1',
      nome: 'Maria Silva',
      email: 'maria.silva@email.com',
      telefone: '(11) 99999-9999',
      endereco: 'Rua das Flores, 123 - São Paulo',
      pets: ['Bella', 'Max'],
      ultimaVisita: '2024-01-15',
      proximoAgendamento: '2024-01-22',
      pontosFidelidade: 850,
      nivel: 'Ouro',
      aniversario: '1985-03-15',
      preferencias: ['Banho Premium', 'Tosa Artística', 'Aromateriapia'],
      totalGasto: 2450.00,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150'
    },
    {
      id: '2',
      nome: 'João Santos',
      email: 'joao.santos@email.com',
      telefone: '(11) 88888-8888',
      endereco: 'Av. Principal, 456 - São Paulo',
      pets: ['Lucky'],
      ultimaVisita: '2024-01-10',
      pontosFidelidade: 320,
      nivel: 'Prata',
      aniversario: '1990-07-22',
      preferencias: ['Consulta Veterinária', 'Vacinação'],
      totalGasto: 890.00
    },
    {
      id: '3',
      nome: 'Ana Costa',
      email: 'ana.costa@email.com',
      telefone: '(11) 77777-7777',
      endereco: 'Rua do Parque, 789 - São Paulo',
      pets: ['Nina', 'Thor', 'Mel'],
      ultimaVisita: '2024-01-12',
      proximoAgendamento: '2024-01-20',
      pontosFidelidade: 1250,
      nivel: 'Diamante',
      aniversario: '1988-01-18',
      preferencias: ['Pacote Completo', 'Day Care', 'Treinamento'],
      totalGasto: 4200.00,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150'
    },
    {
      id: '4',
      nome: 'Pedro Oliveira',
      email: 'pedro.oliveira@email.com',
      telefone: '(11) 66666-6666',
      endereco: 'Rua Nova, 321 - São Paulo',
      pets: ['Rex'],
      ultimaVisita: '2024-01-08',
      pontosFidelidade: 120,
      nivel: 'Bronze',
      aniversario: '1995-11-30',
      preferencias: ['Banho Simples'],
      totalGasto: 350.00
    }
  ];

  const filteredClientes = clientes.filter(cliente =>
    cliente.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cliente.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cliente.pets.some(pet => pet.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const clientesAniversariantes = clientes.filter(cliente => {
    const today = new Date();
    const aniversario = new Date(cliente.aniversario);
    return aniversario.getMonth() === today.getMonth() && 
           aniversario.getDate() === today.getDate();
  });

  const getNivelColor = (nivel: string) => {
    switch (nivel) {
      case 'Bronze': return 'bg-amber-600';
      case 'Prata': return 'bg-gray-500';
      case 'Ouro': return 'bg-yellow-500';
      case 'Diamante': return 'bg-blue-500';
      default: return 'bg-gray-400';
    }
  };

  const getNivelIcon = (nivel: string) => {
    switch (nivel) {
      case 'Diamante': return '💎';
      case 'Ouro': return '🥇';
      case 'Prata': return '🥈';
      case 'Bronze': return '🥉';
      default: return '⭐';
    }
  };

  return (
    <div className="space-y-6" role="main" aria-label="Módulo de Clientes">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold">👥 Central de Clientes</h1>
          <p className="text-muted-foreground mt-2">
            Relacionamento premium com seus clientes PETIUM
          </p>
        </div>

        <div className="flex items-center gap-4">
          <PetiumMascot 
            variant="happy" 
            size="small"
            message={clientesAniversariantes.length > 0 ? 
              `🎂 ${clientesAniversariantes.length} cliente(s) fazem aniversário hoje!` : 
              "Vamos cuidar bem dos nossos clientes!"
            }
          />
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-primary to-accent-copper">
                <Plus className="w-4 h-4 mr-2" />
                Novo Cliente
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Cadastrar Novo Cliente</DialogTitle>
                <DialogDescription>
                  Em breve: formulário completo de cadastro com integração automática
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <Input placeholder="Nome completo" />
                <Input placeholder="E-mail" type="email" />
                <Input placeholder="Telefone" />
                <Input placeholder="Endereço" />
                <Button className="w-full">Cadastrar Cliente</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Alertas de Aniversário */}
      {clientesAniversariantes.length > 0 && (
        <Card className="border-accent-gold bg-gradient-to-r from-accent/20 to-accent-gold/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Cake className="w-5 h-5 text-accent-gold" />
              <div>
                <p className="font-medium">🎉 Aniversariantes de Hoje!</p>
                <p className="text-sm text-muted-foreground">
                  {clientesAniversariantes.map(c => c.nome).join(', ')} fazem aniversário hoje.
                  Que tal enviar uma mensagem especial?
                </p>
              </div>
              <Button size="sm" className="ml-auto">
                <Gift className="w-4 h-4 mr-2" />
                Enviar Parabéns
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Métricas Rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="petium-card">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{clientes.length}</p>
                <p className="text-sm text-muted-foreground">Clientes Ativos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="petium-card">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-accent-gold/10 rounded-lg">
                <Star className="w-6 h-6 text-accent-gold" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {clientes.filter(c => c.nivel === 'Diamante' || c.nivel === 'Ouro').length}
                </p>
                <p className="text-sm text-muted-foreground">Clientes VIP</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="petium-card">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-500/10 rounded-lg">
                <Calendar className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {clientes.filter(c => c.proximoAgendamento).length}
                </p>
                <p className="text-sm text-muted-foreground">Agendamentos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="petium-card">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-pink-500/10 rounded-lg">
                <Cake className="w-6 h-6 text-pink-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{clientesAniversariantes.length}</p>
                <p className="text-sm text-muted-foreground">Aniversariantes</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Busca e Filtros */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Buscar por cliente, pet ou e-mail..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline">
          <Filter className="w-4 h-4 mr-2" />
          Filtros
        </Button>
      </div>

      {/* Tabs de Clientes */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full max-w-lg grid-cols-4">
          <TabsTrigger value="todos">Todos</TabsTrigger>
          <TabsTrigger value="vip">VIP</TabsTrigger>
          <TabsTrigger value="recentes">Recentes</TabsTrigger>
          <TabsTrigger value="aniversario">Aniversário</TabsTrigger>
        </TabsList>

        <TabsContent value="todos" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredClientes.map((cliente) => (
              <Card key={cliente.id} className="petium-card hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-16 h-16">
                      <AvatarImage src={cliente.avatar} alt={cliente.nome} />
                      <AvatarFallback className="bg-primary/10 text-primary font-bold">
                        {cliente.nome.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold truncate">{cliente.nome}</h3>
                        <Badge className={`${getNivelColor(cliente.nivel)} text-white`}>
                          {getNivelIcon(cliente.nivel)} {cliente.nivel}
                        </Badge>
                      </div>

                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4" />
                          <span className="truncate">{cliente.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          <span>{cliente.telefone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Heart className="w-4 h-4" />
                          <span>{cliente.pets.join(', ')}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="text-sm">
                          <span className="text-accent-gold font-medium">
                            {cliente.pontosFidelidade} pontos
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <MessageCircle className="w-4 h-4" />
                          </Button>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="sm" onClick={() => setSelectedCliente(cliente)}>
                                Ver Perfil
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle className="flex items-center gap-3">
                                  <Avatar className="w-12 h-12">
                                    <AvatarImage src={cliente.avatar} alt={cliente.nome} />
                                    <AvatarFallback className="bg-primary/10">
                                      {cliente.nome.split(' ').map(n => n[0]).join('')}
                                    </AvatarFallback>
                                  </Avatar>
                                  {cliente.nome}
                                  <Badge className={`${getNivelColor(cliente.nivel)} text-white`}>
                                    {getNivelIcon(cliente.nivel)} {cliente.nivel}
                                  </Badge>
                                </DialogTitle>
                              </DialogHeader>
                              
                              <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <h4 className="font-medium mb-2">Informações de Contato</h4>
                                    <div className="space-y-2 text-sm">
                                      <div className="flex items-center gap-2">
                                        <Mail className="w-4 h-4 text-muted-foreground" />
                                        <span>{cliente.email}</span>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <Phone className="w-4 h-4 text-muted-foreground" />
                                        <span>{cliente.telefone}</span>
                                      </div>
                                      <div className="flex items-start gap-2">
                                        <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                                        <span>{cliente.endereco}</span>
                                      </div>
                                    </div>
                                  </div>

                                  <div>
                                    <h4 className="font-medium mb-2">Programa de Fidelidade</h4>
                                    <div className="space-y-2 text-sm">
                                      <div className="flex justify-between">
                                        <span>Pontos Acumulados:</span>
                                        <span className="font-bold text-accent-gold">
                                          {cliente.pontosFidelidade}
                                        </span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span>Total Gasto:</span>
                                        <span className="font-bold">
                                          R$ {cliente.totalGasto.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                        </span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span>Nível:</span>
                                        <Badge className={`${getNivelColor(cliente.nivel)} text-white`}>
                                          {cliente.nivel}
                                        </Badge>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                <div>
                                  <h4 className="font-medium mb-2">Pets Cadastrados</h4>
                                  <div className="flex flex-wrap gap-2">
                                    {cliente.pets.map((pet, index) => (
                                      <Badge key={index} variant="secondary">
                                        🐕 {pet}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>

                                <div>
                                  <h4 className="font-medium mb-2">Preferências</h4>
                                  <div className="flex flex-wrap gap-2">
                                    {cliente.preferencias.map((pref, index) => (
                                      <Badge key={index} variant="outline">
                                        {pref}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>

                                <div className="flex gap-3">
                                  <Button className="flex-1">
                                    <Calendar className="w-4 h-4 mr-2" />
                                    Agendar Serviço
                                  </Button>
                                  <Button variant="outline" className="flex-1">
                                    <MessageCircle className="w-4 h-4 mr-2" />
                                    Enviar Mensagem
                                  </Button>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="vip">
          <div className="text-center p-12">
            <div className="mb-4">
              <Star className="w-16 h-16 text-accent-gold mx-auto mb-4" />
              <h3 className="text-xl font-bold">Clientes VIP</h3>
              <p className="text-muted-foreground">
                Programa especial para clientes Ouro e Diamante em desenvolvimento
              </p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="recentes">
          <div className="text-center p-12">
            <div className="mb-4">
              <Calendar className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold">Clientes Recentes</h3>
              <p className="text-muted-foreground">
                Filtro por data de cadastro em desenvolvimento
              </p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="aniversario">
          <div className="space-y-4">
            {clientesAniversariantes.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {clientesAniversariantes.map((cliente) => (
                  <Card key={cliente.id} className="petium-card border-accent-gold">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <Avatar className="w-16 h-16">
                            <AvatarImage src={cliente.avatar} alt={cliente.nome} />
                            <AvatarFallback className="bg-accent-gold/10">
                              {cliente.nome.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="absolute -top-2 -right-2 bg-accent-gold text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
                            🎂
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold">{cliente.nome}</h3>
                          <p className="text-sm text-muted-foreground">
                            Faz aniversário hoje! 🎉
                          </p>
                          <Button size="sm" className="mt-2">
                            <Gift className="w-4 h-4 mr-2" />
                            Enviar Parabéns
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center p-12">
                <Cake className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-bold">Nenhum aniversariante hoje</h3>
                <p className="text-muted-foreground">
                  Volte amanhã para ver se há clientes fazendo aniversário!
                </p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}