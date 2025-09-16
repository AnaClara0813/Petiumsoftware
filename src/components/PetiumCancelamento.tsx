import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Checkbox } from './ui/checkbox';
import { 
  HeartCrack, 
  ArrowLeft, 
  Gift, 
  Star,
  AlertTriangle,
  CheckCircle,
  Zap,
  Phone,
  Mail,
  MessageCircle
} from 'lucide-react';
import { PetiumMascot } from './PetiumMascot';
import { PetiumLogo } from './PetiumLogo';

interface PetiumCancelamentoProps {
  onBack?: () => void;
  onCancel?: () => void;
  onKeepSubscription?: () => void;
}

export function PetiumCancelamento({ onBack, onCancel, onKeepSubscription }: PetiumCancelamentoProps) {
  const [step, setStep] = useState<'survey' | 'offer' | 'confirmation' | 'success'>('survey');
  const [reason, setReason] = useState('');
  const [feedback, setFeedback] = useState('');
  const [email, setEmail] = useState('');
  const [exportData, setExportData] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSpecialOffer, setShowSpecialOffer] = useState(false);

  const cancellationReasons = [
    { id: 'price', label: 'Muito caro para meu orçamento', icon: '💰' },
    { id: 'features', label: 'Não tem as funcionalidades que preciso', icon: '⚡' },
    { id: 'complexity', label: 'Muito complicado de usar', icon: '🤔' },
    { id: 'support', label: 'Suporte insatisfatório', icon: '😔' },
    { id: 'competition', label: 'Encontrei uma alternativa melhor', icon: '🔄' },
    { id: 'business', label: 'Fechei meu petshop', icon: '🏪' },
    { id: 'temporary', label: 'Pausa temporária', icon: '⏸️' },
    { id: 'other', label: 'Outro motivo', icon: '📝' }
  ];

  const handleSurveySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simular processamento
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    
    // Mostrar oferta especial baseada no motivo
    if (['price', 'temporary', 'features'].includes(reason)) {
      setShowSpecialOffer(true);
      setStep('offer');
    } else {
      setStep('confirmation');
    }
  };

  const handleFinalCancel = async () => {
    setIsLoading(true);
    
    // Simular cancelamento
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsLoading(false);
    setStep('success');
  };

  const getMascotMessage = () => {
    switch (step) {
      case 'survey':
        return "😢 Que pena que você quer sair... Me conte o que aconteceu?";
      case 'offer':
        return "🎁 Espera! Que tal uma oferta especial só para você?";
      case 'confirmation':
        return "💔 Mesmo assim você quer cancelar? Vou sentir saudades...";
      case 'success':
        return "😭 Adeus... Mas saiba que estarei sempre aqui se precisar!";
      default:
        return "Como posso te ajudar?";
    }
  };

  const getMascotVariant = () => {
    switch (step) {
      case 'survey':
        return 'sad' as const;
      case 'offer':
        return 'happy' as const;
      case 'confirmation':
        return 'crying' as const;
      case 'success':
        return 'crying' as const;
      default:
        return 'sad' as const;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-red-50/10 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-6">
        {/* Header */}
        <div className="text-center">
          <PetiumLogo size="lg" />
          <h1 className="mt-6 font-heading text-2xl font-bold">Cancelar Assinatura</h1>
          <p className="mt-2 text-muted-foreground">
            Que pena que você quer nos deixar...
          </p>
        </div>

        {/* Mascot Emotivo */}
        <div className="flex justify-center">
          <PetiumMascot 
            variant={getMascotVariant()}
            size="large"
            message={getMascotMessage()}
            animate={step === 'offer'}
          />
        </div>

        {/* Main Card */}
        <Card className="petium-card border-red-200 dark:border-red-800">
          <CardContent className="p-6">
            {step === 'survey' && (
              <form onSubmit={handleSurveySubmit} className="space-y-6">
                <div>
                  <h3 className="font-medium text-lg mb-4">
                    Por que você está cancelando?
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Seu feedback é muito importante para melhorarmos o PETIUM
                  </p>
                  
                  <RadioGroup value={reason} onValueChange={setReason}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {cancellationReasons.map((reasonOption) => (
                        <Label
                          key={reasonOption.id}
                          htmlFor={reasonOption.id}
                          className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                        >
                          <RadioGroupItem value={reasonOption.id} id={reasonOption.id} />
                          <span className="text-lg">{reasonOption.icon}</span>
                          <span className="flex-1 text-sm">{reasonOption.label}</span>
                        </Label>
                      ))}
                    </div>
                  </RadioGroup>
                </div>

                {reason && (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="feedback">
                        Conte-nos mais detalhes (opcional)
                      </Label>
                      <Textarea
                        id="feedback"
                        placeholder="Sua opinião é muito valiosa para nós..."
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        className="mt-2"
                        rows={3}
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="export" 
                        checked={exportData}
                        onCheckedChange={(checked) => setExportData(!!checked)}
                      />
                      <Label htmlFor="export" className="text-sm">
                        Quero receber meus dados por e-mail antes do cancelamento
                      </Label>
                    </div>

                    {exportData && (
                      <div>
                        <Label htmlFor="email">E-mail para envio dos dados</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="seu@email.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="mt-2"
                          required
                        />
                      </div>
                    )}
                  </div>
                )}

                <div className="flex gap-4">
                  <Button 
                    type="button"
                    variant="outline" 
                    onClick={onBack}
                    className="flex-1"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Voltar
                  </Button>
                  <Button 
                    type="submit" 
                    className="flex-1 bg-red-600 hover:bg-red-700"
                    disabled={!reason || isLoading}
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        Processando...
                      </div>
                    ) : (
                      "Continuar"
                    )}
                  </Button>
                </div>
              </form>
            )}

            {step === 'offer' && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-r from-accent-gold to-accent-copper rounded-full flex items-center justify-center mb-4">
                    <Gift className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-medium text-xl">Oferta Especial!</h3>
                  <p className="text-muted-foreground mt-2">
                    Que tal uma última chance de continuar conosco?
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="border-accent-gold bg-gradient-to-br from-accent-gold/5 to-accent-copper/5">
                    <CardContent className="p-6 text-center">
                      <Star className="w-8 h-8 text-accent-gold mx-auto mb-3" />
                      <h4 className="font-semibold mb-2">50% OFF</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Nos próximos 3 meses
                      </p>
                      <Badge className="bg-accent-gold text-black">
                        Oferta limitada
                      </Badge>
                    </CardContent>
                  </Card>

                  <Card className="border-primary bg-gradient-to-br from-primary/5 to-secondary/5">
                    <CardContent className="p-6 text-center">
                      <Zap className="w-8 h-8 text-primary mx-auto mb-3" />
                      <h4 className="font-semibold mb-2">Pausa Gratuita</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Até 6 meses sem cobrança
                      </p>
                      <Badge variant="outline">
                        Volte quando quiser
                      </Badge>
                    </CardContent>
                  </Card>
                </div>

                <div className="p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-medium mb-2">Por que nossa oferta é especial:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Mantenha todos os seus dados salvos</li>
                    <li>• Acesso completo a todas as funcionalidades</li>
                    <li>• Suporte prioritário durante o período</li>
                    <li>• Sem taxa de reativação</li>
                  </ul>
                </div>

                <div className="flex gap-4">
                  <Button 
                    variant="outline" 
                    onClick={() => setStep('confirmation')}
                    className="flex-1"
                  >
                    Não, quero cancelar
                  </Button>
                  <Button 
                    onClick={onKeepSubscription}
                    className="flex-1 bg-gradient-to-r from-accent-gold to-accent-copper"
                  >
                    <Gift className="w-4 h-4 mr-2" />
                    Aceitar Oferta
                  </Button>
                </div>
              </div>
            )}

            {step === 'confirmation' && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-4">
                    <AlertTriangle className="w-8 h-8 text-red-600" />
                  </div>
                  <h3 className="font-medium text-xl">Confirmação de Cancelamento</h3>
                  <p className="text-muted-foreground mt-2">
                    Tem certeza que deseja cancelar sua assinatura?
                  </p>
                </div>

                <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                  <h4 className="font-medium text-red-800 dark:text-red-200 mb-2">
                    ⚠️ O que acontecerá após o cancelamento:
                  </h4>
                  <ul className="text-sm text-red-700 dark:text-red-300 space-y-1">
                    <li>• Você perderá acesso a todas as funcionalidades premium</li>
                    <li>• Seus dados serão mantidos por 30 dias para reativação</li>
                    <li>• Após 30 dias, todos os dados serão excluídos permanentemente</li>
                    <li>• Agendamentos ativos serão cancelados automaticamente</li>
                  </ul>
                </div>

                <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <h4 className="font-medium mb-2">💡 Alternativas ao cancelamento:</h4>
                  <div className="space-y-2">
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Phone className="w-4 h-4 mr-2" />
                      Falar com nossa equipe: (11) 3000-PETIUM
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Chat ao vivo com suporte especializado
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Mail className="w-4 h-4 mr-2" />
                      Enviar e-mail: suporte@petium.com.br
                    </Button>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button 
                    variant="outline" 
                    onClick={() => setStep('survey')}
                    className="flex-1"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Voltar
                  </Button>
                  <Button 
                    onClick={handleFinalCancel}
                    className="flex-1 bg-red-600 hover:bg-red-700"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        Cancelando...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <HeartCrack className="w-4 h-4" />
                        Confirmar Cancelamento
                      </div>
                    )}
                  </Button>
                </div>
              </div>
            )}

            {step === 'success' && (
              <div className="text-center space-y-6">
                <div className="w-16 h-16 mx-auto bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-red-600" />
                </div>
                
                <div>
                  <h3 className="font-medium text-xl">Assinatura Cancelada</h3>
                  <p className="text-muted-foreground mt-2">
                    Sua assinatura foi cancelada com sucesso.<br />
                    Enviamos uma confirmação por e-mail.
                  </p>
                </div>

                <div className="p-6 bg-muted/50 rounded-lg">
                  <h4 className="font-medium mb-3">💙 Obrigado por ter usado o PETIUM!</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Foi um prazer ter você conosco. Lembre-se que você pode 
                    reativar sua conta a qualquer momento nos próximos 30 dias.
                  </p>
                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground">
                      🔒 Seus dados estarão seguros até: <strong>30 de Fevereiro de 2024</strong>
                    </p>
                    <p className="text-xs text-muted-foreground">
                      📧 Reativação rápida: apenas faça login normalmente
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button 
                    onClick={onCancel}
                    className="w-full bg-gradient-to-r from-primary to-accent-copper"
                  >
                    Finalizar
                  </Button>
                  
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">
                      Mudou de ideia?{' '}
                      <Button variant="link" className="text-xs p-0 h-auto" onClick={onKeepSubscription}>
                        Reativar agora mesmo
                      </Button>
                    </p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Footer de Apoio */}
        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            Precisa de ajuda?{' '}
            <Button variant="link" className="text-xs p-0 h-auto">
              Fale conosco
            </Button>
            {' '}ou{' '}
            <Button variant="link" className="text-xs p-0 h-auto">
              consulte nossas FAQs
            </Button>
          </p>
        </div>
      </div>
    </div>
  );
}