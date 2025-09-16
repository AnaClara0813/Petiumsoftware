import React from 'react';
import { 
  ArrowRight, 
  CheckCircle, 
  BarChart3, 
  Calendar, 
  Users, 
  Shield,
  Smartphone,
  Zap,
  Clock,
  TrendingUp,
  Play,
  Star
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { PetiumLogo } from './PetiumLogo';

interface PetiumLandingPageProps {
  onLogin: () => void;
  onSignup: () => void;
}

export function PetiumLandingPage({ onLogin, onSignup }: PetiumLandingPageProps) {
  const features = [
    {
      icon: Zap,
      title: 'Produtividade Total',
      description: 'Agilize o atendimento com agenda inteligente e fluxos otimizados'
    },
    {
      icon: BarChart3,
      title: 'Controle Completo',
      description: 'Dashboards em tempo real com métricas que importam para o seu negócio'
    },
    {
      icon: Clock,
      title: 'Economia de Tempo',
      description: 'Automatize tarefas repetitivas e foque no que realmente importa'
    },
    {
      icon: TrendingUp,
      title: 'Crescimento Real',
      description: 'Insights e relatórios que ajudam a tomar decisões estratégicas'
    }
  ];

  const benefits = [
    'Agenda inteligente com notificações automáticas',
    'Controle de estoque com alertas de reposição',
    'Gestão financeira completa e relatórios detalhados',
    'Fichas de pets com histórico completo',
    'Comunicação automatizada com clientes',
    'Dashboard com métricas em tempo real'
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <PetiumLogo size="lg" />
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onLogin}>
              Entrar
            </Button>
            <Button onClick={onSignup}>
              Criar Conta
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge variant="secondary" className="mb-6">
            🚀 Sistema Premium para Petshops
          </Badge>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Sua gestão pet,<br />
            fácil e tecnológica!
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            O PETIUM é a solução completa para gerenciar seu petshop com eficiência, 
            produtividade e resultados reais. Interface limpa, funcionalidades poderosas.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" onClick={onSignup} className="group">
              Começar Gratuitamente
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" onClick={onLogin}>
              <Play className="mr-2 h-4 w-4" />
              Ver Demonstração
            </Button>
          </div>
          
          {/* System Preview */}
          <div className="relative">
            <div className="bg-gradient-to-t from-background via-transparent to-transparent absolute inset-0 z-10" />
            <Card className="overflow-hidden max-w-4xl mx-auto">
              <CardContent className="p-0">
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-8">
                  <div className="bg-card rounded-lg shadow-lg border p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-400" />
                        <div className="w-3 h-3 rounded-full bg-yellow-400" />
                        <div className="w-3 h-3 rounded-full bg-green-400" />
                      </div>
                      <div className="text-sm text-muted-foreground">PETIUM Dashboard</div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      <div className="bg-primary/10 p-4 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Calendar className="h-4 w-4 text-primary" />
                          <span className="text-sm font-medium">Agendamentos Hoje</span>
                        </div>
                        <div className="text-2xl font-bold">18</div>
                      </div>
                      <div className="bg-secondary/10 p-4 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="h-4 w-4 text-secondary" />
                          <span className="text-sm font-medium">Faturamento</span>
                        </div>
                        <div className="text-2xl font-bold">R$ 2.840</div>
                      </div>
                      <div className="bg-accent/50 p-4 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Users className="h-4 w-4 text-accent-foreground" />
                          <span className="text-sm font-medium">Clientes Ativos</span>
                        </div>
                        <div className="text-2xl font-bold">247</div>
                      </div>
                    </div>
                    
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <div className="text-xs text-muted-foreground mb-2">Interface real do sistema</div>
                      <div className="h-20 bg-gradient-to-r from-primary/20 to-secondary/20 rounded" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Por que escolher o PETIUM?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Desenvolvido especificamente para petshops que querem crescer com tecnologia
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">
                Tudo que você precisa<br />
                em um só lugar
              </h2>
              <p className="text-muted-foreground mb-8">
                Sistema completo e integrado para gerenciar todos os aspectos 
                do seu petshop com eficiência e profissionalismo.
              </p>
              
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
              
              <Button size="lg" className="mt-8" onClick={onSignup}>
                Experimentar Agora
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            
            <div className="relative">
              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="bg-gradient-to-br from-primary/5 to-secondary/5 p-8">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-3 bg-card rounded-lg border">
                        <Calendar className="h-5 w-5 text-primary" />
                        <div className="flex-1">
                          <div className="font-medium">Agenda Inteligente</div>
                          <div className="text-sm text-muted-foreground">Próximo: Buddy às 14h</div>
                        </div>
                        <Badge variant="secondary">Hoje</Badge>
                      </div>
                      
                      <div className="flex items-center gap-3 p-3 bg-card rounded-lg border">
                        <BarChart3 className="h-5 w-5 text-secondary" />
                        <div className="flex-1">
                          <div className="font-medium">Relatórios Automáticos</div>
                          <div className="text-sm text-muted-foreground">Vendas em alta: +15%</div>
                        </div>
                        <Badge variant="default">↗️</Badge>
                      </div>
                      
                      <div className="flex items-center gap-3 p-3 bg-card rounded-lg border">
                        <Smartphone className="h-5 w-5 text-accent-copper" />
                        <div className="flex-1">
                          <div className="font-medium">Mobile-First</div>
                          <div className="text-sm text-muted-foreground">Acesse de qualquer lugar</div>
                        </div>
                        <Badge variant="outline">📱</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Pronto para revolucionar<br />
            seu petshop?
          </h2>
          <p className="text-xl opacity-90 mb-8">
            Junte-se a centenas de petshops que já transformaram sua gestão com o PETIUM
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" onClick={onSignup} className="group">
              Começar Agora - Grátis
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary" onClick={onLogin}>
              Fazer Login
            </Button>
          </div>
          
          <div className="mt-8 flex items-center justify-center gap-6 text-sm opacity-80">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span>100% Seguro</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4" />
              <span>Suporte Premium</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              <span>Setup Gratuito</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <PetiumLogo size="md" />
              <p className="text-sm text-muted-foreground mt-4">
                Sistema premium de gestão para petshops modernos e tecnológicos.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Produto</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div>Funcionalidades</div>
                <div>Preços</div>
                <div>Demonstração</div>
                <div>API</div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Suporte</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div>Central de Ajuda</div>
                <div>Contato</div>
                <div>Tutoriais</div>
                <div>Status do Sistema</div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div>Termos de Uso</div>
                <div>Política de Privacidade</div>
                <div>LGPD</div>
                <div>Cookies</div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <div>© 2024 PETIUM. Todos os direitos reservados.</div>
            <div className="flex gap-4 mt-4 md:mt-0">
              <span>CNPJ: 00.000.000/0001-00</span>
              <span>•</span>
              <span>Versão 2.1.0</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}