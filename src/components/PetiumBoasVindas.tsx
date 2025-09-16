import React, { useState, useEffect } from 'react';
import { CheckCircle, Sparkles, Crown, Gift, ArrowRight, Calendar, Users, BarChart3 } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { PetiumLogo } from './PetiumLogo';
import { PetiumMascot } from './PetiumMascot';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PetiumBoasVindasProps {
  userInfo?: {
    name: string;
    businessName: string;
    mascotName?: string;
  };
  onContinue: () => void;
}

export function PetiumBoasVindas({ userInfo, onContinue }: PetiumBoasVindasProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const steps = [
    {
      title: "🎉 Conta criada com sucesso!",
      description: "Bem-vindo à família PETIUM",
      duration: 2000
    },
    {
      title: "🚀 Preparando seu ambiente",
      description: "Configurando tudo para você",
      duration: 1500
    },
    {
      title: "🏆 Ativando recursos premium",
      description: "Desbloqueando funcionalidades especiais",
      duration: 1500
    },
    {
      title: "✅ Tudo pronto!",
      description: "Sua conta está configurada",
      duration: 1000
    }
  ];

  const benefits = [
    {
      icon: Gift,
      title: "14 dias grátis",
      description: "Teste completo sem compromisso",
      color: "text-green-600"
    },
    {
      icon: Crown,
      title: "Suporte Premium",
      description: "Atendimento prioritário 24/7",
      color: "text-accent-gold"
    },
    {
      icon: Sparkles,
      title: "Migração Gratuita",
      description: "Importamos seus dados atuais",
      color: "text-primary"
    }
  ];

  const nextSteps = [
    {
      icon: Calendar,
      title: "Configure sua agenda",
      description: "Importe compromissos existentes",
      action: "Configurar agora"
    },
    {
      icon: Users,
      title: "Cadastre sua equipe",
      description: "Adicione funcionários e permissões",
      action: "Adicionar equipe"
    },
    {
      icon: BarChart3,
      title: "Explore os relatórios",
      description: "Veja insights do seu negócio",
      action: "Ver relatórios"
    }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentStep < steps.length - 1) {
        setCurrentStep(prev => prev + 1);
        setProgress(((currentStep + 1) / steps.length) * 100);
      }
    }, steps[currentStep].duration);

    return () => clearTimeout(timer);
  }, [currentStep, steps]);

  useEffect(() => {
    setProgress(((currentStep + 1) / steps.length) * 100);
  }, [currentStep]);

  const mascotMessage = currentStep < steps.length - 1 
    ? steps[currentStep].description 
    : `Olá ${userInfo?.name?.split(' ')[0]}! Estou muito feliz em te conhecer! 🎉`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/10 to-secondary/10 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <PetiumLogo size="xl" />
          <h1 className="font-heading text-3xl lg:text-4xl font-bold">
            {steps[currentStep].title}
          </h1>
          <p className="text-xl text-muted-foreground">
            {steps[currentStep].description}
          </p>
        </div>

        {/* Progress */}
        <div className="max-w-md mx-auto space-y-2">
          <Progress value={progress} className="h-3" />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Passo {currentStep + 1} de {steps.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
        </div>

        {/* Main Content */}
        {currentStep < steps.length - 1 ? (
          /* Loading Animation */
          <div className="flex flex-col items-center space-y-8">
            <div className="relative">
              <div className="w-32 h-32 border-8 border-primary/20 border-t-primary rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <PetiumMascot 
                  size="lg" 
                  mood="excited"
                  message={mascotMessage}
                  showBubble={true}
                />
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-lg text-muted-foreground">
                Configurando sua experiência personalizada...
              </p>
            </div>
          </div>
        ) : (
          /* Success Content */
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Welcome Message */}
            <div className="space-y-8">
              <div className="flex justify-center lg:justify-start">
                <PetiumMascot 
                  size="lg" 
                  mood="celebration"
                  message={mascotMessage}
                  showBubble={true}
                  customizations={{
                    name: userInfo?.mascotName || 'Rex'
                  }}
                />
              </div>

              <div className="space-y-4">
                <h2 className="font-heading text-2xl lg:text-3xl font-bold">
                  Parabéns, {userInfo?.name?.split(' ')[0]}! 🎉
                </h2>
                <p className="text-lg text-muted-foreground">
                  O <strong>{userInfo?.businessName}</strong> agora faz parte da família PETIUM! 
                  Você tem acesso completo a todas as funcionalidades premium.
                </p>
              </div>

              {/* Benefits */}
              <div className="grid gap-4">
                <h3 className="font-semibold mb-2">🎁 Seus benefícios de boas-vindas:</h3>
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-card rounded-lg border border-border">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 flex items-center justify-center`}>
                      <benefit.icon className={`h-6 w-6 ${benefit.color}`} />
                    </div>
                    <div>
                      <h4 className="font-semibold">{benefit.title}</h4>
                      <p className="text-sm text-muted-foreground">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Button 
                size="lg" 
                className="w-full lg:w-auto bg-gradient-to-r from-primary to-secondary text-lg px-8"
                onClick={onContinue}
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Começar configuração
              </Button>
            </div>

            {/* Right Side - Next Steps */}
            <div className="space-y-6">
              <div className="relative">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx8cGV0JTIwYnVzaW5lc3MlMjBzdWNjZXNzJTIwb3duZXJ8ZW58MXx8fHwxNzU3OTg5NTM3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Pet business success"
                  className="w-full h-64 object-cover rounded-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-2xl" />
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-semibold">Próximo: Configurar sistema</p>
                  <p className="text-sm opacity-90">3 passos rápidos para começar</p>
                </div>
              </div>

              <Card className="petium-card">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">📝 Próximos passos recomendados:</h3>
                  <div className="space-y-4">
                    {nextSteps.map((step, index) => (
                      <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 flex items-center justify-center">
                            <step.icon className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-medium text-sm">{step.title}</h4>
                            <p className="text-xs text-muted-foreground">{step.description}</p>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-sm text-green-700 dark:text-green-300">
                  💡 <strong>Dica:</strong> Complete a configuração inicial para desbloquear 
                  recursos extras e ganhar +7 dias de teste grátis!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        {currentStep === steps.length - 1 && (
          <div className="text-center pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Precisa de ajuda? Nossa equipe está disponível 24/7
            </p>
            <Button variant="link" className="text-sm">
              Falar com suporte
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}