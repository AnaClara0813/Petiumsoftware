import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User, Building, Phone, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { PetiumLogo } from './PetiumLogo';
import { PetiumMascot } from './PetiumMascot';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PetiumCadastroProps {
  onComplete: () => void;
  onBackToLogin: () => void;
}

export function PetiumCadastro({ onComplete, onBackToLogin }: PetiumCadastroProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    // Passo 1 - Dados Pessoais
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    
    // Passo 2 - Dados do Negócio
    businessName: '',
    businessType: '',
    businessSize: '',
    cnpj: '',
    
    // Passo 3 - Aceites
    termsAccepted: false,
    privacyAccepted: false,
    marketingAccepted: false
  });

  const totalSteps = 3;
  const progress = (currentStep / totalSteps) * 100;

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateStep1 = () => {
    return formData.name && 
           formData.email && 
           formData.phone && 
           formData.password.length >= 8 && 
           formData.password === formData.confirmPassword;
  };

  const validateStep2 = () => {
    return formData.businessName && formData.businessType && formData.businessSize;
  };

  const validateStep3 = () => {
    return formData.termsAccepted && formData.privacyAccepted;
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    
    // Simular criação da conta
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    setIsLoading(false);
    onComplete();
  };

  const getMascotMessage = () => {
    switch (currentStep) {
      case 1:
        return "Vamos criar sua conta! Primeiro, me conte sobre você.";
      case 2:
        return "Agora sobre seu negócio! Estou animado para te ajudar.";
      case 3:
        return "Quase lá! Só falta aceitar nossos termos.";
      default:
        return "Bem-vindo ao PETIUM!";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-secondary/10 flex">
      {/* Left Side - Hero */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/30 z-10" />
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1556909110-f6e7ad7d3136?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx8cGV0JTIwc2hvcCUyMG93bmVyJTIwaGFwcHklMjBzdWNjZXNzfGVufDF8fHx8MTc1Nzk4OTUzN3ww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Pet Business Success"
          className="w-full h-full object-cover"
        />
        
        <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-white p-12">
          <div className="text-center space-y-6 max-w-md">
            <div className="space-y-4">
              <h1 className="font-heading text-4xl font-bold">
                Junte-se a +5.000 Petshops
              </h1>
              <p className="text-xl text-white/90">
                Transforme seu negócio com o sistema mais amado do Brasil
              </p>
            </div>
            
            <div className="grid grid-cols-1 gap-4">
              <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-lg p-3">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span className="text-sm">Setup gratuito e migração inclusa</span>
              </div>
              <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-lg p-3">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span className="text-sm">Suporte premium 24/7</span>
              </div>
              <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-lg p-3">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span className="text-sm">14 dias grátis, sem cartão</span>
              </div>
            </div>

            <div className="flex justify-center">
              <PetiumMascot 
                size="lg" 
                mood="celebration"
                message="Vamos transformar seu petshop juntos!"
                showBubble={true}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center">
            <PetiumLogo size="lg" className="justify-center" />
            <p className="text-muted-foreground mt-2">Cadastro Premium</p>
          </div>

          {/* Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Passo {currentStep} de {totalSteps}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Mascot */}
          <div className="flex justify-center">
            <PetiumMascot 
              size="md" 
              mood="happy"
              message={getMascotMessage()}
              showBubble={true}
            />
          </div>

          {/* Form Card */}
          <Card className="petium-card shadow-2xl border-0">
            <CardHeader className="text-center">
              <div className="hidden lg:block mb-4">
                <PetiumLogo size="md" />
              </div>
              <CardTitle className="text-2xl font-heading">
                {currentStep === 1 && "Crie sua conta"}
                {currentStep === 2 && "Dados do negócio"}
                {currentStep === 3 && "Finalizar cadastro"}
              </CardTitle>
              <CardDescription>
                {currentStep === 1 && "Vamos começar com suas informações pessoais"}
                {currentStep === 2 && "Conte sobre seu petshop"}
                {currentStep === 3 && "Aceite nossos termos para continuar"}
              </CardDescription>
            </CardHeader>

            <CardContent>
              {/* Passo 1 - Dados Pessoais */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome completo</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        id="name"
                        placeholder="Seu nome completo"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="pl-10 h-12"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="seu@email.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="pl-10 h-12"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">WhatsApp</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        id="phone"
                        placeholder="(11) 99999-9999"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="pl-10 h-12"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Senha</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Mínimo 8 caracteres"
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        className="pl-10 pr-10 h-12"
                        required
                        minLength={8}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirmar senha</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Digite a senha novamente"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        className="pl-10 pr-10 h-12"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                    {formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword && (
                      <div className="flex items-center gap-2 text-red-600 text-xs">
                        <AlertCircle className="w-3 h-3" />
                        As senhas não coincidem
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Passo 2 - Dados do Negócio */}
              {currentStep === 2 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="businessName">Nome do petshop</Label>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        id="businessName"
                        placeholder="Nome do seu petshop"
                        value={formData.businessName}
                        onChange={(e) => handleInputChange('businessName', e.target.value)}
                        className="pl-10 h-12"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Tipo de estabelecimento</Label>
                    <Select value={formData.businessType} onValueChange={(value) => handleInputChange('businessType', value)}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Selecione o tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="petshop">Petshop Completo</SelectItem>
                        <SelectItem value="veterinaria">Clínica Veterinária</SelectItem>
                        <SelectItem value="hotel">Hotel para Pets</SelectItem>
                        <SelectItem value="estetica">Estética Animal</SelectItem>
                        <SelectItem value="daycare">Creche para Pets</SelectItem>
                        <SelectItem value="loja">Loja de Produtos</SelectItem>
                        <SelectItem value="multiplo">Múltiplos Serviços</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Tamanho do negócio</Label>
                    <Select value={formData.businessSize} onValueChange={(value) => handleInputChange('businessSize', value)}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Quantos funcionários?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="solo">Só eu</SelectItem>
                        <SelectItem value="small">2-5 funcionários</SelectItem>
                        <SelectItem value="medium">6-15 funcionários</SelectItem>
                        <SelectItem value="large">16-50 funcionários</SelectItem>
                        <SelectItem value="enterprise">Mais de 50 funcionários</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cnpj">CNPJ (opcional)</Label>
                    <Input
                      id="cnpj"
                      placeholder="00.000.000/0000-00"
                      value={formData.cnpj}
                      onChange={(e) => handleInputChange('cnpj', e.target.value)}
                      className="h-12"
                    />
                    <p className="text-xs text-muted-foreground">
                      Para emissão de nota fiscal
                    </p>
                  </div>
                </div>
              )}

              {/* Passo 3 - Termos */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div className="text-center space-y-2">
                    <h3 className="font-semibold">Quase lá!</h3>
                    <p className="text-sm text-muted-foreground">
                      Leia e aceite nossos termos para finalizar
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-muted/30 rounded-lg space-y-3">
                      <div className="flex items-start space-x-3">
                        <Checkbox
                          id="terms"
                          checked={formData.termsAccepted}
                          onCheckedChange={(checked) => handleInputChange('termsAccepted', checked as boolean)}
                        />
                        <div className="space-y-1">
                          <Label htmlFor="terms" className="text-sm font-medium cursor-pointer">
                            Aceito os Termos de Uso
                          </Label>
                          <p className="text-xs text-muted-foreground">
                            Li e concordo com os{' '}
                            <Button variant="link" className="text-xs p-0 h-auto text-primary">
                              Termos de Uso
                            </Button>
                            {' '}do PETIUM
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <Checkbox
                          id="privacy"
                          checked={formData.privacyAccepted}
                          onCheckedChange={(checked) => handleInputChange('privacyAccepted', checked as boolean)}
                        />
                        <div className="space-y-1">
                          <Label htmlFor="privacy" className="text-sm font-medium cursor-pointer">
                            Aceito a Política de Privacidade
                          </Label>
                          <p className="text-xs text-muted-foreground">
                            Li e concordo com a{' '}
                            <Button variant="link" className="text-xs p-0 h-auto text-primary">
                              Política de Privacidade
                            </Button>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <Checkbox
                          id="marketing"
                          checked={formData.marketingAccepted}
                          onCheckedChange={(checked) => handleInputChange('marketingAccepted', checked as boolean)}
                        />
                        <div className="space-y-1">
                          <Label htmlFor="marketing" className="text-sm font-medium cursor-pointer">
                            Quero receber novidades (opcional)
                          </Label>
                          <p className="text-xs text-muted-foreground">
                            Dicas, novidades e conteúdos exclusivos do PETIUM
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <h4 className="text-sm font-medium mb-2 text-green-800 dark:text-green-200">
                        🎁 Bônus de Boas-vindas
                      </h4>
                      <ul className="text-xs text-green-700 dark:text-green-300 space-y-1">
                        <li>• 14 dias de teste grátis</li>
                        <li>• Setup e migração gratuitos</li>
                        <li>• Suporte premium incluído</li>
                        <li>• Treinamento da equipe</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6 border-t border-border">
                <Button
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Voltar
                </Button>

                {currentStep < totalSteps ? (
                  <Button
                    onClick={nextStep}
                    className="bg-gradient-to-r from-primary to-secondary"
                    disabled={
                      (currentStep === 1 && !validateStep1()) ||
                      (currentStep === 2 && !validateStep2())
                    }
                  >
                    Continuar
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    className="bg-gradient-to-r from-primary to-secondary"
                    disabled={!validateStep3() || isLoading}
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Criando conta...
                      </div>
                    ) : (
                      'Criar Conta PETIUM'
                    )}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Back to Login */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Já tem uma conta?{' '}
              <Button 
                variant="link" 
                onClick={onBackToLogin}
                className="text-primary p-0 h-auto"
              >
                Fazer login
              </Button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}