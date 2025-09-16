import React, { useState } from 'react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Check, 
  Upload, 
  User, 
  Building, 
  Palette, 
  Settings,
  Sparkles,
  Heart,
  Trophy
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { PetiumMascot } from './PetiumMascot';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PetiumOnboardingProps {
  onComplete: () => void;
}

export function PetiumOnboarding({ onComplete }: PetiumOnboardingProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    // Personal Info
    name: '',
    email: '',
    phone: '',
    
    // Business Info
    businessName: '',
    businessType: '',
    address: '',
    team_size: '',
    
    // Mascot Customization
    mascotName: 'Rex',
    mascotBandana: '#8b4513',
    mascotAccessory: 'bandana',
    
    // Preferences
    notifications: true,
    whatsapp_integration: true,
    auto_backup: true,
    dark_mode: false
  });

  const [mascotMessage, setMascotMessage] = useState("Olá! Eu sou o Rex, seu novo assistente! Vamos configurar seu PETIUM juntos? 🐾");
  const [mascotMood, setMascotMood] = useState<'happy' | 'excited' | 'celebration'>('happy');

  const steps = [
    {
      id: 'welcome',
      title: 'Bem-vindo ao PETIUM!',
      description: 'Vamos começar nossa jornada juntos',
      icon: Heart
    },
    {
      id: 'personal',
      title: 'Suas Informações',
      description: 'Me conte um pouco sobre você',
      icon: User
    },
    {
      id: 'business',
      title: 'Seu Petshop',
      description: 'Dados do seu negócio',
      icon: Building
    },
    {
      id: 'mascot',
      title: 'Personalize o Rex',
      description: 'Deixe-me do seu jeito!',
      icon: Palette
    },
    {
      id: 'preferences',
      title: 'Preferências',
      description: 'Configure o sistema',
      icon: Settings
    },
    {
      id: 'complete',
      title: 'Tudo Pronto!',
      description: 'Bem-vindo à família PETIUM',
      icon: Trophy
    }
  ];

  const progress = ((currentStep + 1) / steps.length) * 100;

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      updateMascotMessage();
    } else {
      onComplete();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      updateMascotMessage();
    }
  };

  const updateMascotMessage = () => {
    const messages = [
      "Perfeito! Agora me conte sobre você 😊",
      "Ótimo! Vamos falar sobre seu petshop 🏪",
      "Que legal! Agora vou me personalizar para você 🎨",
      "Quase lá! Vamos configurar suas preferências ⚙️",
      "Parabéns! Estamos prontos para começar! 🎉"
    ];
    
    if (currentStep < messages.length) {
      setMascotMessage(messages[currentStep]);
      setMascotMood(currentStep === messages.length - 1 ? 'celebration' : 'excited');
    }
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const renderStepContent = () => {
    switch (steps[currentStep].id) {
      case 'welcome':
        return (
          <div className="text-center space-y-8">
            <div className="flex justify-center">
              <PetiumMascot 
                size="lg" 
                mood="celebration"
                message="Bem-vindo à revolução dos petshops!"
                showBubble={true}
              />
            </div>
            
            <div className="space-y-4">
              <h2 className="font-heading text-3xl font-bold">
                Bem-vindo ao PETIUM! 🎉
              </h2>
              <p className="text-lg text-muted-foreground max-w-md mx-auto">
                Você está prestes a transformar completamente a gestão do seu petshop. 
                Vamos configurar tudo juntos em poucos minutos!
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-lg mx-auto">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <p className="text-sm font-medium">Mascote Interativo</p>
              </div>
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-gradient-to-r from-secondary to-accent-copper rounded-full flex items-center justify-center mx-auto">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <p className="text-sm font-medium">Interface Premium</p>
              </div>
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-copper to-accent-gold rounded-full flex items-center justify-center mx-auto">
                  <Trophy className="h-6 w-6 text-white" />
                </div>
                <p className="text-sm font-medium">Sistema Gamificado</p>
              </div>
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-gradient-to-r from-pet-warm to-pet-trust rounded-full flex items-center justify-center mx-auto">
                  <Check className="h-6 w-6 text-white" />
                </div>
                <p className="text-sm font-medium">Fácil de Usar</p>
              </div>
            </div>
          </div>
        );

      case 'personal':
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="font-heading text-2xl font-bold">Me conte sobre você</h2>
              <p className="text-muted-foreground">Essas informações me ajudam a personalizar sua experiência</p>
            </div>

            <div className="grid gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Seu nome completo</Label>
                <Input
                  id="name"
                  placeholder="Ex: Maria Silva"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">WhatsApp</Label>
                <Input
                  id="phone"
                  placeholder="(11) 99999-9999"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="h-12"
                />
              </div>
            </div>
          </div>
        );

      case 'business':
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="font-heading text-2xl font-bold">Sobre seu petshop</h2>
              <p className="text-muted-foreground">Vamos configurar as informações do seu negócio</p>
            </div>

            <div className="grid gap-4">
              <div className="space-y-2">
                <Label htmlFor="businessName">Nome do petshop</Label>
                <Input
                  id="businessName"
                  placeholder="Ex: Pet Care Premium"
                  value={formData.businessName}
                  onChange={(e) => handleInputChange('businessName', e.target.value)}
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="businessType">Tipo de estabelecimento</Label>
                <Select value={formData.businessType} onValueChange={(value) => handleInputChange('businessType', value)}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Selecione o tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="petshop">Petshop</SelectItem>
                    <SelectItem value="veterinaria">Clínica Veterinária</SelectItem>
                    <SelectItem value="hotel">Hotel para Pets</SelectItem>
                    <SelectItem value="estetica">Estética Animal</SelectItem>
                    <SelectItem value="multiplo">Múltiplos Serviços</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="team_size">Tamanho da equipe</Label>
                <Select value={formData.team_size} onValueChange={(value) => handleInputChange('team_size', value)}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Quantas pessoas trabalham?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Só eu</SelectItem>
                    <SelectItem value="2-5">2-5 pessoas</SelectItem>
                    <SelectItem value="6-10">6-10 pessoas</SelectItem>
                    <SelectItem value="11+">Mais de 10 pessoas</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Endereço (opcional)</Label>
                <Textarea
                  id="address"
                  placeholder="Rua, número, bairro, cidade"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  rows={3}
                />
              </div>
            </div>
          </div>
        );

      case 'mascot':
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="font-heading text-2xl font-bold">Personalize o Rex</h2>
              <p className="text-muted-foreground">Deixe-me do jeito que você gosta!</p>
            </div>

            <div className="flex justify-center mb-8">
              <PetiumMascot 
                size="lg" 
                mood="happy"
                customizations={{
                  name: formData.mascotName,
                  bandanaColor: formData.mascotBandana
                }}
              />
            </div>

            <div className="grid gap-6">
              <div className="space-y-2">
                <Label htmlFor="mascotName">Como quer me chamar?</Label>
                <Input
                  id="mascotName"
                  placeholder="Ex: Rex, Buddy, Luna..."
                  value={formData.mascotName}
                  onChange={(e) => handleInputChange('mascotName', e.target.value)}
                  className="h-12"
                />
              </div>

              <div className="space-y-3">
                <Label>Cor da bandana</Label>
                <div className="grid grid-cols-6 gap-3">
                  {[
                    { color: '#8b4513', name: 'Marrom' },
                    { color: '#d4af37', name: 'Dourado' },
                    { color: '#dc2626', name: 'Vermelho' },
                    { color: '#2563eb', name: 'Azul' },
                    { color: '#16a34a', name: 'Verde' },
                    { color: '#9333ea', name: 'Roxo' }
                  ].map((option) => (
                    <button
                      key={option.color}
                      onClick={() => handleInputChange('mascotBandana', option.color)}
                      className={`w-12 h-12 rounded-full border-4 transition-all ${
                        formData.mascotBandana === option.color 
                          ? 'border-foreground scale-110' 
                          : 'border-border hover:scale-105'
                      }`}
                      style={{ backgroundColor: option.color }}
                      title={option.name}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Label>Acessório favorito</Label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'bandana', name: 'Bandana', emoji: '🔺' },
                    { id: 'bowtie', name: 'Gravata', emoji: '🎀' },
                    { id: 'hat', name: 'Chapéu', emoji: '🎩' }
                  ].map((accessory) => (
                    <button
                      key={accessory.id}
                      onClick={() => handleInputChange('mascotAccessory', accessory.id)}
                      className={`p-4 rounded-lg border-2 text-center transition-all ${
                        formData.mascotAccessory === accessory.id
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="text-2xl mb-2">{accessory.emoji}</div>
                      <div className="text-sm font-medium">{accessory.name}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'preferences':
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="font-heading text-2xl font-bold">Suas preferências</h2>
              <p className="text-muted-foreground">Configure o sistema do seu jeito</p>
            </div>

            <div className="space-y-6">
              <Card className="petium-card">
                <CardHeader>
                  <CardTitle className="text-lg">Notificações</CardTitle>
                  <CardDescription>Como você quer ser avisado sobre eventos importantes</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="notifications"
                      checked={formData.notifications}
                      onCheckedChange={(checked) => handleInputChange('notifications', checked as boolean)}
                    />
                    <Label htmlFor="notifications">Receber notificações do sistema</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="whatsapp_integration"
                      checked={formData.whatsapp_integration}
                      onCheckedChange={(checked) => handleInputChange('whatsapp_integration', checked as boolean)}
                    />
                    <Label htmlFor="whatsapp_integration">Integração com WhatsApp</Label>
                  </div>
                </CardContent>
              </Card>

              <Card className="petium-card">
                <CardHeader>
                  <CardTitle className="text-lg">Backup & Segurança</CardTitle>
                  <CardDescription>Mantenha seus dados sempre seguros</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="auto_backup"
                      checked={formData.auto_backup}
                      onCheckedChange={(checked) => handleInputChange('auto_backup', checked as boolean)}
                    />
                    <Label htmlFor="auto_backup">Backup automático diário</Label>
                  </div>
                </CardContent>
              </Card>

              <Card className="petium-card">
                <CardHeader>
                  <CardTitle className="text-lg">Aparência</CardTitle>
                  <CardDescription>Personalize a interface</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="dark_mode"
                      checked={formData.dark_mode}
                      onCheckedChange={(checked) => handleInputChange('dark_mode', checked as boolean)}
                    />
                    <Label htmlFor="dark_mode">Modo escuro (pode ser alterado depois)</Label>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 'complete':
        return (
          <div className="text-center space-y-8">
            <div className="flex justify-center">
              <PetiumMascot 
                size="lg" 
                mood="celebration"
                message="Parabéns! Agora somos uma equipe! 🎉"
                showBubble={true}
                customizations={{
                  name: formData.mascotName,
                  bandanaColor: formData.mascotBandana
                }}
              />
            </div>
            
            <div className="space-y-4">
              <h2 className="font-heading text-3xl font-bold">
                🎉 Parabéns, {formData.name.split(' ')[0]}!
              </h2>
              <p className="text-lg text-muted-foreground max-w-md mx-auto">
                Seu PETIUM está configurado e pronto para revolucionar o 
                <strong> {formData.businessName}</strong>!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div className="p-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg">
                <div className="text-2xl mb-2">📊</div>
                <h3 className="font-semibold mb-1">Dashboard Personalizado</h3>
                <p className="text-sm text-muted-foreground">Métricas e gráficos do seu negócio</p>
              </div>
              <div className="p-4 bg-gradient-to-r from-secondary/10 to-accent-copper/10 rounded-lg">
                <div className="text-2xl mb-2">🐾</div>
                <h3 className="font-semibold mb-1">{formData.mascotName} Te Ajuda</h3>
                <p className="text-sm text-muted-foreground">Seu assistente virtual personalizado</p>
              </div>
              <div className="p-4 bg-gradient-to-r from-accent-copper/10 to-accent-gold/10 rounded-lg">
                <div className="text-2xl mb-2">🚀</div>
                <h3 className="font-semibold mb-1">Pronto para Usar</h3>
                <p className="text-sm text-muted-foreground">Comece a gerenciar agora mesmo</p>
              </div>
            </div>

            <div className="p-6 bg-gradient-to-r from-accent/20 to-secondary/10 rounded-lg border border-secondary/20">
              <h3 className="font-semibold mb-2">🎁 Bônus de Boas-vindas</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Por fazer parte da família PETIUM, você ganhou:
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                <Badge variant="secondary">30 dias grátis extra</Badge>
                <Badge variant="secondary">Migração gratuita</Badge>
                <Badge variant="secondary">Suporte prioritário</Badge>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/10 to-secondary/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl petium-card shadow-2xl">
        <CardHeader className="text-center border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <Badge variant="outline" className="text-primary">
              Passo {currentStep + 1} de {steps.length}
            </Badge>
            <div className="flex items-center gap-2">
              <PetiumMascot 
                size="sm" 
                mood={mascotMood}
                message={mascotMessage}
                showBubble={true}
                customizations={{
                  name: formData.mascotName,
                  bandanaColor: formData.mascotBandana
                }}
              />
            </div>
          </div>
          
          <Progress value={progress} className="mb-4" />
          
          <div className="flex items-center justify-center gap-3">
            {(() => {
              const StepIcon = steps[currentStep].icon;
              return <StepIcon className="h-8 w-8 text-primary" />;
            })()}
            <div className="text-left">
              <CardTitle className="text-xl">{steps[currentStep].title}</CardTitle>
              <CardDescription>{steps[currentStep].description}</CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-8">
          {renderStepContent()}
        </CardContent>

        <div className="px-8 pb-8">
          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 0}
              className="flex items-center gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Voltar
            </Button>

            <Button
              onClick={nextStep}
              className="bg-gradient-to-r from-primary to-secondary flex items-center gap-2"
              disabled={
                (steps[currentStep].id === 'personal' && (!formData.name || !formData.email)) ||
                (steps[currentStep].id === 'business' && !formData.businessName)
              }
            >
              {currentStep === steps.length - 1 ? (
                <>
                  <Trophy className="h-4 w-4" />
                  Entrar no PETIUM
                </>
              ) : (
                <>
                  Continuar
                  <ChevronRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}