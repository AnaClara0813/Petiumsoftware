import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { 
  HelpCircle, 
  Search, 
  Book, 
  MessageCircle, 
  Video,
  FileText,
  Zap,
  Users,
  Phone,
  Mail,
  Clock,
  CheckCircle,
  Play,
  ExternalLink,
  Star,
  ThumbsUp,
  Send
} from 'lucide-react';
import { PetiumMascot } from './PetiumMascot';

interface FAQ {
  id: string;
  pergunta: string;
  resposta: string;
  categoria: string;
  popularidade: number;
  tags: string[];
}

interface Tutorial {
  id: string;
  titulo: string;
  descricao: string;
  duracao: string;
  categoria: string;
  dificuldade: 'iniciante' | 'intermediario' | 'avancado';
  thumbnail: string;
  popular: boolean;
}

export function PetiumAjuda() {
  const [activeTab, setActiveTab] = useState('faq');
  const [searchTerm, setSearchTerm] = useState('');
  const [chatAberto, setChatAberto] = useState(false);
  const [mensagemChat, setMensagemChat] = useState('');

  const faqs: FAQ[] = [
    {
      id: '1',
      pergunta: 'Como cadastrar um novo pet?',
      resposta: 'Para cadastrar um novo pet, vá até a seção "Pets" no menu principal, clique no botão "+ Novo Pet" e preencha as informações solicitadas como nome, espécie, raça, idade e dados de saúde. O mascote Rex te guiará durante todo o processo!',
      categoria: 'pets',
      popularidade: 95,
      tags: ['cadastro', 'pets', 'básico']
    },
    {
      id: '2',
      pergunta: 'Como funciona o sistema de agendamentos?',
      resposta: 'O sistema de agendamentos do PETIUM é inteligente! Você pode criar novos agendamentos na seção "Agenda", escolher serviços, horários disponíveis e o sistema automaticamente calcula durações e evita conflitos. Também enviamos lembretes automáticos para os clientes.',
      categoria: 'agenda',
      popularidade: 90,
      tags: ['agendamento', 'agenda', 'horários']
    },
    {
      id: '3',
      pergunta: 'Como alterar a personalidade do mascote?',
      resposta: 'Você pode personalizar o comportamento dos mascotes Rex nas Configurações > Aparência > Preferências do Mascote. Escolha entre personalidades como Amigável, Profissional, Brincalhão ou Calmo para adequar às suas preferências.',
      categoria: 'configuracoes',
      popularidade: 75,
      tags: ['mascote', 'personalização', 'configurações']
    },
    {
      id: '4',
      pergunta: 'Como visualizar relatórios financeiros?',
      resposta: 'Acesse a seção "Relatórios" para visualizar análises completas de receitas, despesas, lucro líquido e gráficos interativos. Você pode filtrar por período, categoria de serviço e exportar os dados em PDF.',
      categoria: 'financeiro',
      popularidade: 85,
      tags: ['relatórios', 'financeiro', 'análise']
    },
    {
      id: '5',
      pergunta: 'Como configurar notificações?',
      resposta: 'Vá em Configurações > Notificações para personalizar como deseja receber alertas. Você pode habilitar notificações por e-mail, push, SMS ou WhatsApp para diferentes tipos de eventos como agendamentos, aniversários e metas atingidas.',
      categoria: 'notificacoes',
      popularidade: 70,
      tags: ['notificações', 'alertas', 'configurações']
    }
  ];

  const tutoriais: Tutorial[] = [
    {
      id: '1',
      titulo: 'Primeiros Passos no PETIUM',
      descricao: 'Aprenda o básico para começar a usar o sistema',
      duracao: '8 min',
      categoria: 'iniciante',
      dificuldade: 'iniciante',
      thumbnail: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300',
      popular: true
    },
    {
      id: '2',
      titulo: 'Gerenciando Agendamentos',
      descricao: 'Como organizar e otimizar sua agenda',
      duracao: '12 min',
      categoria: 'agenda',
      dificuldade: 'intermediario',
      thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300',
      popular: true
    },
    {
      id: '3',
      titulo: 'Relatórios e Analytics',
      descricao: 'Extraia insights poderosos dos seus dados',
      duracao: '15 min',
      categoria: 'avancado',
      dificuldade: 'avancado',
      thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300',
      popular: false
    },
    {
      id: '4',
      titulo: 'Programa de Fidelidade',
      descricao: 'Configure e gerencie pontos dos clientes',
      duracao: '10 min',
      categoria: 'clientes',
      dificuldade: 'intermediario',
      thumbnail: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300',
      popular: true
    }
  ];

  const faqsFiltradas = faqs.filter(faq =>
    faq.pergunta.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.resposta.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getDificuldadeColor = (dificuldade: string) => {
    switch (dificuldade) {
      case 'iniciante': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200';
      case 'intermediario': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200';
      case 'avancado': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-200';
    }
  };

  return (
    <div className="space-y-6" role="main" aria-label="Central de Ajuda">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold">❓ Central de Ajuda</h1>
          <p className="text-muted-foreground mt-2">
            Tire suas dúvidas e aprenda a usar o PETIUM como um especialista
          </p>
        </div>

        <div className="flex items-center gap-4">
          <PetiumMascot 
            variant="thinking" 
            size="small"
            message="Estou aqui para te ajudar! Em que posso te auxiliar hoje?"
          />
          <Button 
            onClick={() => setChatAberto(!chatAberto)}
            className="bg-gradient-to-r from-primary to-accent-copper"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Chat ao Vivo
          </Button>
        </div>
      </div>

      {/* Busca Global */}
      <Card className="petium-card">
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Busque por tutoriais, perguntas frequentes ou tópicos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 text-lg h-12"
            />
          </div>
          
          {searchTerm && (
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-sm text-muted-foreground">Sugestões populares:</span>
              {['cadastrar pet', 'agendamento', 'relatórios', 'configurações', 'mascote'].map(tag => (
                <Button
                  key={tag}
                  variant="outline"
                  size="sm"
                  onClick={() => setSearchTerm(tag)}
                  className="text-xs h-7"
                >
                  {tag}
                </Button>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Acesso Rápido */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="petium-card hover:shadow-md transition-all cursor-pointer">
          <CardContent className="p-6 text-center">
            <Book className="w-12 h-12 text-primary mx-auto mb-3" />
            <h3 className="font-medium mb-2">Guia Completo</h3>
            <p className="text-sm text-muted-foreground">
              Manual completo do usuário
            </p>
          </CardContent>
        </Card>

        <Card className="petium-card hover:shadow-md transition-all cursor-pointer">
          <CardContent className="p-6 text-center">
            <Video className="w-12 h-12 text-primary mx-auto mb-3" />
            <h3 className="font-medium mb-2">Vídeo Tutoriais</h3>
            <p className="text-sm text-muted-foreground">
              Aprenda assistindo
            </p>
          </CardContent>
        </Card>

        <Card className="petium-card hover:shadow-md transition-all cursor-pointer">
          <CardContent className="p-6 text-center">
            <MessageCircle className="w-12 h-12 text-primary mx-auto mb-3" />
            <h3 className="font-medium mb-2">Comunidade</h3>
            <p className="text-sm text-muted-foreground">
              Conecte-se com outros usuários
            </p>
          </CardContent>
        </Card>

        <Card className="petium-card hover:shadow-md transition-all cursor-pointer">
          <CardContent className="p-6 text-center">
            <Phone className="w-12 h-12 text-primary mx-auto mb-3" />
            <h3 className="font-medium mb-2">Suporte Direto</h3>
            <p className="text-sm text-muted-foreground">
              Fale com nossa equipe
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs de Conteúdo */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full max-w-2xl grid-cols-4">
          <TabsTrigger value="faq" className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4" />
            FAQ
          </TabsTrigger>
          <TabsTrigger value="tutoriais" className="flex items-center gap-2">
            <Video className="w-4 h-4" />
            Tutoriais
          </TabsTrigger>
          <TabsTrigger value="guias" className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Guias
          </TabsTrigger>
          <TabsTrigger value="contato" className="flex items-center gap-2">
            <MessageCircle className="w-4 h-4" />
            Contato
          </TabsTrigger>
        </TabsList>

        <TabsContent value="faq" className="space-y-6">
          <Card className="petium-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5" />
                Perguntas Frequentes
              </CardTitle>
              <CardDescription>
                Respostas para as dúvidas mais comuns dos usuários PETIUM
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {faqsFiltradas.map((faq) => (
                  <AccordionItem key={faq.id} value={faq.id}>
                    <AccordionTrigger className="text-left">
                      <div className="flex items-center gap-3 flex-1">
                        <span>{faq.pergunta}</span>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {faq.categoria}
                          </Badge>
                          <div className="flex items-center gap-1">
                            <ThumbsUp className="w-3 h-3 text-green-600" />
                            <span className="text-xs text-muted-foreground">
                              {faq.popularidade}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="pt-4 space-y-4">
                        <p className="text-muted-foreground">{faq.resposta}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex flex-wrap gap-2">
                            {faq.tags.map((tag, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm">
                              <ThumbsUp className="w-4 h-4 mr-1" />
                              Útil
                            </Button>
                            <Button variant="ghost" size="sm">
                              <ExternalLink className="w-4 h-4 mr-1" />
                              Ver tutorial
                            </Button>
                          </div>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tutoriais" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tutoriais.map((tutorial) => (
              <Card key={tutorial.id} className="petium-card hover:shadow-lg transition-all duration-300 group">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img 
                    src={tutorial.thumbnail} 
                    alt={tutorial.titulo}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center group-hover:bg-black/30 transition-colors">
                    <Button size="lg" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm">
                      <Play className="w-6 h-6 mr-2" />
                      Assistir
                    </Button>
                  </div>
                  {tutorial.popular && (
                    <Badge className="absolute top-3 left-3 bg-accent-gold text-black">
                      <Star className="w-3 h-3 mr-1" />
                      Popular
                    </Badge>
                  )}
                </div>
                
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{tutorial.titulo}</h3>
                      <p className="text-muted-foreground text-sm">{tutorial.descricao}</p>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Badge className={getDificuldadeColor(tutorial.dificuldade)}>
                          {tutorial.dificuldade}
                        </Badge>
                        <span className="text-sm text-muted-foreground flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {tutorial.duracao}
                        </span>
                      </div>
                      <Button variant="outline" size="sm">
                        <Play className="w-4 h-4 mr-2" />
                        Assistir
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="guias" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Guias de Início Rápido</CardTitle>
                <CardDescription>
                  Comece a usar o PETIUM em poucos minutos
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { titulo: 'Configuração Inicial', tempo: '5 min', completo: true },
                  { titulo: 'Primeiro Agendamento', tempo: '3 min', completo: true },
                  { titulo: 'Cadastro de Pets', tempo: '4 min', completo: false },
                  { titulo: 'Relatórios Básicos', tempo: '6 min', completo: false }
                ].map((guia, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      {guia.completo ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <div className="w-5 h-5 border-2 rounded-full border-muted-foreground" />
                      )}
                      <div>
                        <p className="font-medium">{guia.titulo}</p>
                        <p className="text-sm text-muted-foreground">{guia.tempo}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      {guia.completo ? 'Revisar' : 'Começar'}
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Recursos Avançados</CardTitle>
                <CardDescription>
                  Maximize o potencial do seu petshop
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { titulo: 'Automações Inteligentes', nivel: 'Avançado' },
                  { titulo: 'Integrações com APIs', nivel: 'Técnico' },
                  { titulo: 'Analytics Avançados', nivel: 'Intermediário' },
                  { titulo: 'Personalização Completa', nivel: 'Avançado' }
                ].map((recurso, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{recurso.titulo}</p>
                      <Badge variant="outline" className="text-xs mt-1">
                        {recurso.nivel}
                      </Badge>
                    </div>
                    <Button variant="outline" size="sm">
                      <FileText className="w-4 h-4 mr-2" />
                      Ler Guia
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="contato" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Canais de Suporte</CardTitle>
                <CardDescription>
                  Escolha a melhor forma de entrar em contato
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 border rounded-lg">
                    <MessageCircle className="w-8 h-8 text-primary" />
                    <div className="flex-1">
                      <h4 className="font-medium">Chat ao Vivo</h4>
                      <p className="text-sm text-muted-foreground">
                        Resposta imediata durante horário comercial
                      </p>
                      <Badge variant="secondary" className="mt-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                        Online
                      </Badge>
                    </div>
                    <Button>Iniciar Chat</Button>
                  </div>

                  <div className="flex items-center gap-4 p-4 border rounded-lg">
                    <Mail className="w-8 h-8 text-primary" />
                    <div className="flex-1">
                      <h4 className="font-medium">E-mail</h4>
                      <p className="text-sm text-muted-foreground">
                        suporte@petium.com.br
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Resposta em até 4 horas
                      </p>
                    </div>
                    <Button variant="outline">Enviar E-mail</Button>
                  </div>

                  <div className="flex items-center gap-4 p-4 border rounded-lg">
                    <Phone className="w-8 h-8 text-primary" />
                    <div className="flex-1">
                      <h4 className="font-medium">Telefone</h4>
                      <p className="text-sm text-muted-foreground">
                        (11) 3000-PETIUM (738486)
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Seg-Sex: 8h às 18h
                      </p>
                    </div>
                    <Button variant="outline">Ligar</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="petium-card">
              <CardHeader>
                <CardTitle>Envie sua Dúvida</CardTitle>
                <CardDescription>
                  Descreva seu problema e te ajudaremos rapidamente
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium">Assunto</label>
                    <Input placeholder="Ex: Problema com agendamentos" />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium">Categoria</label>
                    <select className="w-full p-2 border rounded-md bg-background">
                      <option>Dúvida Técnica</option>
                      <option>Problema no Sistema</option>
                      <option>Sugestão de Melhoria</option>
                      <option>Dúvida de Uso</option>
                      <option>Outros</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium">Descrição</label>
                    <textarea 
                      className="w-full p-3 border rounded-md bg-background min-h-[120px]"
                      placeholder="Descreva detalhadamente sua dúvida ou problema..."
                    />
                  </div>
                  
                  <Button className="w-full">
                    <Send className="w-4 h-4 mr-2" />
                    Enviar Mensagem
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Chat Flutuante */}
      {chatAberto && (
        <div className="fixed bottom-6 right-6 w-80 h-96 bg-card border rounded-lg shadow-2xl z-50">
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-3">
              <PetiumMascot variant="happy" size="small" />
              <div>
                <h4 className="font-medium">Assistente PETIUM</h4>
                <p className="text-xs text-green-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full inline-block mr-1" />
                  Online
                </p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setChatAberto(false)}
            >
              ×
            </Button>
          </div>
          
          <div className="p-4 h-64 overflow-y-auto space-y-3">
            <div className="flex gap-3">
              <PetiumMascot variant="happy" size="small" />
              <div className="bg-primary/10 p-3 rounded-lg flex-1">
                <p className="text-sm">
                  Olá! Sou o assistente virtual do PETIUM. Como posso te ajudar hoje?
                </p>
              </div>
            </div>
          </div>
          
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input 
                placeholder="Digite sua mensagem..."
                value={mensagemChat}
                onChange={(e) => setMensagemChat(e.target.value)}
                className="flex-1"
              />
              <Button size="sm">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}