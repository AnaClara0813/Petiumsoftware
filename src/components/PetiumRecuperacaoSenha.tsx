import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { 
  KeyRound, 
  Mail, 
  ArrowLeft, 
  CheckCircle, 
  Eye, 
  EyeOff,
  Shield,
  Clock,
  AlertCircle
} from 'lucide-react';
import { PetiumMascot } from './PetiumMascot';
import { PetiumLogo } from './PetiumLogo';

interface PetiumRecuperacaoSenhaProps {
  onBack?: () => void;
  onComplete?: () => void;
}

export function PetiumRecuperacaoSenha({ onBack, onComplete }: PetiumRecuperacaoSenhaProps) {
  const [step, setStep] = useState<'email' | 'code' | 'password' | 'success'>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutos

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simular envio de email
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    setStep('code');
    
    // Iniciar contador regressivo
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleCodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simular validação do código
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsLoading(false);
    setStep('password');
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      return;
    }
    
    setIsLoading(true);
    
    // Simular alteração de senha
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    setStep('success');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getMascotMessage = () => {
    switch (step) {
      case 'email':
        return "Não se preocupe! Vamos te ajudar a recuperar o acesso.";
      case 'code':
        return "Verifique seu e-mail! Enviamos um código especial para você.";
      case 'password':
        return "Quase lá! Escolha uma senha forte e segura.";
      case 'success':
        return "🎉 Perfeito! Sua senha foi alterada com sucesso!";
      default:
        return "Estou aqui para te ajudar!";
    }
  };

  const getMascotVariant = () => {
    switch (step) {
      case 'email':
        return 'thinking' as const;
      case 'code':
        return 'happy' as const;
      case 'password':
        return 'thinking' as const;
      case 'success':
        return 'celebrating' as const;
      default:
        return 'happy' as const;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-secondary/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center">
          <PetiumLogo size="lg" />
          <h1 className="mt-6 font-heading text-2xl font-bold">Recuperar Senha</h1>
          <p className="mt-2 text-muted-foreground">
            Vamos te ajudar a voltar ao sistema
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center">
          <div className="flex items-center space-x-2">
            {['email', 'code', 'password', 'success'].map((stepName, index) => (
              <React.Fragment key={stepName}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                  stepName === step 
                    ? 'bg-primary text-primary-foreground' 
                    : ['email', 'code', 'password', 'success'].indexOf(step) > index
                    ? 'bg-green-500 text-white'
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {stepName === 'success' && ['email', 'code', 'password', 'success'].indexOf(step) >= 3 ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    index + 1
                  )}
                </div>
                {index < 3 && (
                  <div className={`w-8 h-0.5 ${
                    ['email', 'code', 'password', 'success'].indexOf(step) > index 
                      ? 'bg-green-500' 
                      : 'bg-muted'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Mascot */}
        <div className="flex justify-center">
          <PetiumMascot 
            mood={step === 'success' ? 'celebration' : 'happy'}
            size="md"
            message={getMascotMessage()}
            showBubble={true}
          />
        </div>

        {/* Main Card */}
        <Card className="petium-card">
          <CardContent className="p-6">
            {step === 'email' && (
              <form onSubmit={handleEmailSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail cadastrado</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-12"
                  />
                  <p className="text-xs text-muted-foreground">
                    Digite o e-mail da sua conta PETIUM
                  </p>
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-12 bg-gradient-to-r from-primary to-accent-copper"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      Enviando...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Enviar Código
                    </div>
                  )}
                </Button>
              </form>
            )}

            {step === 'code' && (
              <form onSubmit={handleCodeSubmit} className="space-y-4">
                <div className="text-center mb-4">
                  <h3 className="font-medium">Código enviado!</h3>
                  <p className="text-sm text-muted-foreground">
                    Enviamos um código de 6 dígitos para<br />
                    <strong>{email}</strong>
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="code">Código de verificação</Label>
                  <Input
                    id="code"
                    type="text"
                    placeholder="000000"
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    required
                    className="h-12 text-center text-2xl font-mono tracking-widest"
                    maxLength={6}
                  />
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">
                      Digite o código recebido por e-mail
                    </p>
                    {timeLeft > 0 ? (
                      <Badge variant="outline" className="text-xs">
                        <Clock className="w-3 h-3 mr-1" />
                        {formatTime(timeLeft)}
                      </Badge>
                    ) : (
                      <Button variant="link" className="text-xs p-0 h-auto">
                        Reenviar código
                      </Button>
                    )}
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-12 bg-gradient-to-r from-primary to-accent-copper"
                  disabled={isLoading || code.length !== 6}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      Verificando...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4" />
                      Verificar Código
                    </div>
                  )}
                </Button>
              </form>
            )}

            {step === 'password' && (
              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <div className="text-center mb-4">
                  <h3 className="font-medium">Nova senha</h3>
                  <p className="text-sm text-muted-foreground">
                    Escolha uma senha forte e segura
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Nova senha</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Digite sua nova senha"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="h-12 pr-10"
                      minLength={8}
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
                  <Label htmlFor="confirmPassword">Confirmar nova senha</Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Digite novamente a senha"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      className="h-12 pr-10"
                      minLength={8}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                  {password && confirmPassword && password !== confirmPassword && (
                    <div className="flex items-center gap-2 text-red-600 text-xs">
                      <AlertCircle className="w-3 h-3" />
                      As senhas não coincidem
                    </div>
                  )}
                </div>

                <div className="p-3 bg-muted/50 rounded-lg">
                  <h4 className="text-sm font-medium mb-2">Sua senha deve ter:</h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li className={`flex items-center gap-2 ${password.length >= 8 ? 'text-green-600' : ''}`}>
                      <div className={`w-2 h-2 rounded-full ${password.length >= 8 ? 'bg-green-500' : 'bg-muted-foreground'}`} />
                      Pelo menos 8 caracteres
                    </li>
                    <li className={`flex items-center gap-2 ${/[A-Z]/.test(password) ? 'text-green-600' : ''}`}>
                      <div className={`w-2 h-2 rounded-full ${/[A-Z]/.test(password) ? 'bg-green-500' : 'bg-muted-foreground'}`} />
                      Uma letra maiúscula
                    </li>
                    <li className={`flex items-center gap-2 ${/[0-9]/.test(password) ? 'text-green-600' : ''}`}>
                      <div className={`w-2 h-2 rounded-full ${/[0-9]/.test(password) ? 'bg-green-500' : 'bg-muted-foreground'}`} />
                      Um número
                    </li>
                  </ul>
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-12 bg-gradient-to-r from-primary to-accent-copper"
                  disabled={isLoading || password !== confirmPassword || password.length < 8}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      Alterando senha...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <KeyRound className="w-4 h-4" />
                      Alterar Senha
                    </div>
                  )}
                </Button>
              </form>
            )}

            {step === 'success' && (
              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                
                <div>
                  <h3 className="font-medium text-lg">Senha alterada com sucesso!</h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    Sua nova senha foi definida com segurança.<br />
                    Agora você pode fazer login normalmente.
                  </p>
                </div>

                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="flex items-center gap-2 text-green-800 dark:text-green-200 text-sm">
                    <Shield className="w-4 h-4" />
                    <span>Sua conta está protegida e segura</span>
                  </div>
                </div>

                <Button 
                  onClick={onComplete}
                  className="w-full h-12 bg-gradient-to-r from-primary to-accent-copper"
                >
                  Fazer Login
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Back Button */}
        {step === 'email' && onBack && (
          <div className="text-center">
            <Button 
              variant="ghost" 
              onClick={onBack}
              className="text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao login
            </Button>
          </div>
        )}

        {/* Help */}
        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            Ainda com problemas?{' '}
            <Button variant="link" className="text-xs p-0 h-auto">
              Entre em contato conosco
            </Button>
          </p>
        </div>
      </div>
    </div>
  );
}