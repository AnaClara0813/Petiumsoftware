import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, LogIn } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { PetiumLogo } from './PetiumLogo';
import { PetiumMascot } from './PetiumMascot';
import { ImageWithFallback } from './figma/ImageWithFallback';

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simular login
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-secondary/10 flex">
      {/* Left Side - Hero Image */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/30 z-10" />
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1648465897636-57cc05755ca2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxwcmVtaXVtJTIwcGV0JTIwZ3Jvb21pbmclMjBzYWxvbiUyMG1vZGVybnxlbnwxfHx8fDE3NTc5ODk1MzF8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Premium Pet Grooming"
          className="w-full h-full object-cover"
        />
        
        {/* Hero Content */}
        <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-white p-12">
          <div className="text-center space-y-6 max-w-md">
            <PetiumMascot 
              size="lg" 
              mood="happy"
              message="Bem-vindo ao futuro da gestão pet!"
              showBubble={true}
            />
            
            <div className="space-y-4">
              <h1 className="font-heading text-4xl font-bold">
                Sistema PETIUM
              </h1>
              <p className="text-xl text-white/90">
                A plataforma mais amada e desejada do Brasil para gestão de petshops
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm backdrop-blur-sm">
                  🏆 Inovação
                </span>
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm backdrop-blur-sm">
                  💎 Premium
                </span>
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm backdrop-blur-sm">
                  🐾 Experiência
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center">
            <PetiumLogo size="lg" className="justify-center" />
            <p className="text-muted-foreground mt-2">Sistema Premium de Gestão Pet</p>
          </div>

          {/* Login Card */}
          <Card className="petium-card shadow-2xl border-0">
            <CardHeader className="space-y-4 pb-8">
              <div className="hidden lg:block">
                <PetiumLogo size="md" />
              </div>
              
              <div>
                <CardTitle className="text-2xl font-heading">
                  Entre na sua conta
                </CardTitle>
                <CardDescription>
                  Acesse sua plataforma PETIUM e transforme seu petshop
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Field */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-semibold">
                    E-mail
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 h-12 bg-input-background border-border focus:border-primary"
                      required
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-semibold">
                    Senha
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Sua senha segura"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10 h-12 bg-input-background border-border focus:border-primary"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="remember"
                      checked={rememberMe}
                      onCheckedChange={setRememberMe}
                    />
                    <Label htmlFor="remember" className="text-sm text-muted-foreground">
                      Lembrar de mim
                    </Label>
                  </div>
                  <Button 
                    variant="link" 
                    className="text-sm text-primary p-0 h-auto"
                    onClick={onGoToRecovery}
                  >
                    Esqueci minha senha
                  </Button>
                </div>

                {/* Login Button */}
                <Button
                  type="submit"
                  className="w-full h-12 bg-gradient-to-r from-primary to-secondary hover:from-primary-dark hover:to-secondary text-primary-foreground font-semibold text-base shadow-lg petium-shadow"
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
                      Entrar no PETIUM
                    </div>
                  )}
                </Button>

                {/* Demo Access & Signup */}
                <div className="text-center space-y-3 pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    Não tem uma conta?{' '}
                    <Button 
                      variant="link" 
                      className="text-primary p-0 h-auto"
                      onClick={onGoToCadastro}
                    >
                      Criar conta grátis
                    </Button>
                  </p>
                  <Button 
                    type="button"
                    variant="outline" 
                    className="w-full border-secondary text-secondary hover:bg-secondary/10"
                    onClick={() => {
                      setEmail('demo@petium.com');
                      setPassword('demo123');
                    }}
                  >
                    Ou acesse a demonstração
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="text-center text-sm text-muted-foreground">
            <p>
              © 2024 PETIUM - Sistema Premium de Gestão Pet
            </p>
            <p className="mt-1">
              Inovação • Inteligência • Carinho • Experiência
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}