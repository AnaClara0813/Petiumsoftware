import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, LogIn } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { Alert, AlertDescription } from '../ui/alert';
import { PetiumLogo } from '../PetiumLogo';

interface PetiumLoginProps {
  onLogin: () => void;
  onGoToCadastro?: () => void;
  onGoToRecovery?: () => void;
}

export function PetiumLogin({ onLogin, onGoToCadastro, onGoToRecovery }: PetiumLoginProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    // Simular autenticação
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Validação básica para demonstração
      if (email === 'admin@petcare.com' && password === '123456') {
        onLogin();
      } else if (email && password) {
        onLogin(); // Para demonstração, qualquer login válido funciona
      } else {
        setError('E-mail e senha são obrigatórios');
      }
    } catch {
      setError('Erro ao fazer login. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="border shadow-sm">
          <CardHeader className="space-y-4 text-center">
            <PetiumLogo size="lg" />
            <div>
              <CardTitle className="text-2xl">Entrar na sua conta</CardTitle>
              <CardDescription>
                Acesse o sistema de gestão do seu petshop
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                    autoComplete="email"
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
                    placeholder="Sua senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10"
                    required
                    autoComplete="current-password"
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

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="remember"
                    checked={rememberMe}
                    onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                  />
                  <Label htmlFor="remember" className="text-sm">
                    Lembrar de mim
                  </Label>
                </div>
                {onGoToRecovery && (
                  <Button 
                    type="button"
                    variant="link" 
                    className="text-sm p-0 h-auto"
                    onClick={onGoToRecovery}
                  >
                    Esqueci minha senha
                  </Button>
                )}
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Entrando...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <LogIn className="h-4 w-4" />
                    Entrar
                  </div>
                )}
              </Button>

              <div className="text-center space-y-2 pt-4 border-t border-border">
                {onGoToCadastro && (
                  <p className="text-sm text-muted-foreground">
                    Não tem uma conta?{' '}
                    <Button 
                      type="button"
                      variant="link" 
                      className="text-primary p-0 h-auto"
                      onClick={onGoToCadastro}
                    >
                      Criar conta
                    </Button>
                  </p>
                )}
                
                <div className="text-xs text-muted-foreground">
                  <p>Para demonstração use:</p>
                  <p>E-mail: admin@petcare.com | Senha: 123456</p>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}