import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, LogIn, LockKeyhole, Sparkles } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Alert, AlertDescription } from '../ui/alert';
import { PetiumLogo } from '../PetiumLogo';
import { Switch } from '../ui/switch';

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

  const handleFillDemoAccess = () => {
    setEmail('demo@petium.com');
    setPassword('petium123');
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-white via-white to-[#f7e9cc] dark:from-[#0f0905] dark:via-[#1a120a] dark:to-[#26170b]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-20 h-96 w-96 rounded-full bg-gradient-to-br from-[#fef3cf] via-[#f5d994] to-[#d4af37] opacity-60 blur-3xl dark:from-[#3f2a19] dark:via-[#7f5520] dark:to-[#cfa94f]" />
        <div className="absolute -bottom-28 -left-10 h-80 w-80 rounded-full bg-gradient-to-br from-[#fff3dd] via-[#f8d79a] to-[#d4af37] opacity-50 blur-3xl dark:from-[#3d2918] dark:via-[#70491b] dark:to-[#d4af37]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.85)_0%,_rgba(255,255,255,0.55)_32%,_rgba(247,233,204,0.35)_56%,_transparent_100%)] dark:bg-[radial-gradient(circle_at_top,_rgba(28,18,10,0.85)_0%,_rgba(28,18,10,0.7)_40%,_rgba(38,23,11,0.6)_65%,_transparent_100%)]" />
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-12">
        <Card className="relative w-full max-w-4xl overflow-hidden border border-white/60 bg-white/90 shadow-[0_28px_90px_-45px_rgba(139,69,19,0.8)] backdrop-blur-[6px] dark:border-amber-500/20 dark:bg-[#24170c]/90">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.75),_rgba(255,255,255,0.55),_transparent_70%)] dark:bg-[radial-gradient(circle_at_top,_rgba(42,30,21,0.95),_rgba(42,30,21,0.7),_transparent_75%)]" />
            <div className="absolute right-8 top-8 h-20 w-20 rounded-full bg-gradient-to-br from-[#f9d58f] via-[#f5c367] to-[#d4af37] opacity-60 blur-2xl dark:from-[#7b4b1d] dark:via-[#c38a30] dark:to-[#f2cf6f]" />
          </div>

          <CardHeader className="relative space-y-6 pb-0">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <PetiumLogo size="md" />
                <div className="text-left">
                  <span className="inline-flex items-center gap-1 rounded-full bg-secondary/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-secondary dark:bg-secondary/30">
                    <Sparkles className="h-3 w-3" /> Premium SaaS petshop
                  </span>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Inteligência, carinho e luxo para a rotina da sua equipe.
                  </p>
                </div>
              </div>

              <AnimatedPetiumMascot />
            </div>

            <div className="space-y-2">
              <CardTitle className="text-3xl font-heading">
                Boas-vindas ao PETIUM
              </CardTitle>
              <CardDescription className="text-base text-muted-foreground">
                Entre com seu acesso exclusivo e encante seus clientes com operações impecáveis.
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="relative space-y-8 pt-8">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-start">
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <Alert variant="destructive" className="border-destructive/40 bg-destructive/10 text-destructive dark:bg-destructive/20">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-semibold text-foreground">
                    E-mail
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="voce@petium.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-12 rounded-xl border border-amber-200/60 bg-white/80 pl-10 text-base shadow-[0_8px_20px_-16px_rgba(139,69,19,0.35)] transition-all focus:border-secondary focus:ring-0 dark:border-amber-500/25 dark:bg-white/5"
                      required
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-semibold text-foreground">
                    Senha
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Sua senha ultra segura"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-12 rounded-xl border border-amber-200/60 bg-white/80 pl-10 pr-12 text-base shadow-[0_8px_20px_-16px_rgba(139,69,19,0.35)] transition-all focus:border-secondary focus:ring-0 dark:border-amber-500/25 dark:bg-white/5"
                      required
                      autoComplete="current-password"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-1.5 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full text-muted-foreground transition-colors hover:bg-secondary/15 hover:text-secondary"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Ocultar senha' : 'Exibir senha'}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-secondary/10 px-4 py-3 dark:bg-secondary/15">
                  <div className="flex items-center gap-3">
                    <Switch
                      id="remember"
                      checked={rememberMe}
                      onCheckedChange={(checked) => setRememberMe(Boolean(checked))}
                      className="h-6 w-11"
                    />
                    <Label htmlFor="remember" className="text-sm font-semibold text-foreground">
                      Lembrar de mim
                    </Label>
                    <span className="text-xs text-muted-foreground">
                      Ative para manter o petshop sempre logado.
                    </span>
                  </div>

                  {onGoToRecovery && (
                    <Button
                      type="button"
                      variant="link"
                      className="text-sm font-semibold text-secondary hover:text-secondary/80"
                      onClick={onGoToRecovery}
                    >
                      Esqueci minha senha
                    </Button>
                  )}
                </div>

                <div className="space-y-4">
                  <Button
                    type="submit"
                    className="group relative flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#f9e3a8] via-[#d4af37] to-[#b8860b] text-base font-semibold text-[#1a1611] shadow-[0_18px_45px_-24px_rgba(191,146,51,0.95)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_24px_52px_-20px_rgba(191,146,51,0.85)] focus-visible:ring-[#d4af37]/40 dark:from-[#d4af37] dark:via-[#b98626] dark:to-[#f0d788] dark:text-[#1a1611]"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                        Entrando...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <LogIn className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5" />
                        Entrar no PETIUM
                      </div>
                    )}
                  </Button>

                  {onGoToCadastro && (
                    <Button
                      type="button"
                      variant="link"
                      className="w-full justify-center text-base font-semibold text-secondary hover:text-secondary/80"
                      onClick={onGoToCadastro}
                    >
                      Criar conta e viver a experiência completa
                    </Button>
                  )}
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-amber-200/50 bg-white/70 px-4 py-3 text-sm text-muted-foreground shadow-[0_12px_30px_-24px_rgba(139,69,19,0.65)] dark:border-amber-500/20 dark:bg-white/5">
                  <LockKeyhole className="h-4 w-4 text-secondary" aria-hidden="true" />
                  <p>
                    Seus dados estão seguros com criptografia de nível bancário. Transparência e privacidade em cada login.
                  </p>
                </div>
              </form>

              <div className="relative h-full rounded-2xl border border-amber-200/70 bg-gradient-to-br from-[#fff7df] via-[#ffe2a3] to-[#ffd175] p-6 text-sm text-foreground shadow-[0_20px_45px_-28px_rgba(139,69,19,0.75)] dark:border-amber-500/30 dark:from-[#3a2817] dark:via-[#6c431b] dark:to-[#b0741c]">
                <div className="pointer-events-none absolute -top-6 right-10 h-12 w-12 rotate-6 rounded-full bg-secondary/50 blur-xl dark:bg-secondary/40" />
                <div className="pointer-events-none absolute inset-0 border border-dashed border-amber-300/60" />
                <div className="relative space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-secondary shadow-sm dark:bg-white/10">
                    <Sparkles className="h-3 w-3" /> Acesso demonstração
                  </div>
                  <p className="text-base font-semibold text-foreground">
                    Explore o PETIUM antes de contratar
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Entre no modo tour guiado e veja dashboards, agenda inteligente e encantamento para clientes VIP.
                  </p>
                  <dl className="space-y-2 rounded-xl bg-white/70 p-4 text-sm text-foreground shadow-inner dark:bg-white/10">
                    <div className="flex items-center justify-between">
                      <dt className="font-medium">E-mail</dt>
                      <dd className="font-semibold">demo@petium.com</dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="font-medium">Senha</dt>
                      <dd className="font-semibold">petium123</dd>
                    </div>
                  </dl>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full justify-center rounded-xl border-secondary/60 bg-secondary/20 text-secondary shadow-sm transition hover:border-secondary hover:bg-secondary/30 dark:border-secondary/40 dark:bg-secondary/10"
                    onClick={handleFillDemoAccess}
                  >
                    Preencher com dados de demonstração
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    Dica: personalize o mascote com as cores da sua marca e encante tutores na primeira visita.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function AnimatedPetiumMascot() {
  return (
    <div className="relative flex h-20 w-20 items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#fff0cc] via-[#f6d994] to-[#d4af37] opacity-70 blur-xl dark:from-[#4a311b] dark:via-[#c0892d] dark:to-[#f4d376]" />
      <div className="relative flex h-16 w-16 items-center justify-center petium-float">
        <div className="absolute -top-2 left-2 h-5 w-4 -rotate-12 rounded-tl-[70%] rounded-tr-[35%] rounded-bl-[25%] rounded-br-[60%] border border-amber-200/70 bg-gradient-to-br from-[#fff4d4] via-[#f9d98c] to-[#e6bb60] dark:border-amber-500/50 dark:from-[#3d2817] dark:via-[#7a4a1b] dark:to-[#d4a13d]" />
        <div className="absolute -top-2 right-2 h-5 w-4 rotate-12 rounded-tr-[70%] rounded-tl-[35%] rounded-br-[25%] rounded-bl-[60%] border border-amber-200/70 bg-gradient-to-br from-[#fff4d4] via-[#f9d98c] to-[#e6bb60] dark:border-amber-500/50 dark:from-[#3d2817] dark:via-[#7a4a1b] dark:to-[#d4a13d]" />
        <div className="relative flex h-16 w-16 items-center justify-center rounded-[40%] border border-amber-200/70 bg-gradient-to-br from-white via-[#fff7e6] to-[#f1d9a2] shadow-md dark:border-amber-500/40 dark:from-[#2d1e13] dark:via-[#3c2515] dark:to-[#6b4317]">
          <span className="petium-blink absolute left-4 top-6 h-2 w-2 rounded-full bg-[#3b2a1a] dark:bg-[#fdf1d2]" />
          <span className="petium-blink absolute right-4 top-6 h-2 w-2 rounded-full bg-[#3b2a1a] dark:bg-[#fdf1d2]" />
          <span className="absolute top-8 left-1/2 h-1.5 w-2 -translate-x-1/2 rounded-full bg-[#d4a44f] dark:bg-[#f4d488]" />
          <span className="absolute top-9 left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-[#d4a44f]/80 dark:bg-[#f4d488]/80" />
          <span className="absolute top-9 left-[34%] h-px w-4 -rotate-6 bg-[#d4a44f]/60 dark:bg-[#f4d488]/60" />
          <span className="absolute top-9 right-[34%] h-px w-4 rotate-6 bg-[#d4a44f]/60 dark:bg-[#f4d488]/60" />
          <div className="absolute bottom-2 left-1/2 flex h-3 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-r from-[#f6d68a] to-[#d4af37] shadow-sm dark:from-[#b17926] dark:to-[#f2cf6f]">
            <div className="h-1.5 w-1.5 rounded-full bg-white/80 dark:bg-[#1a1611]" />
          </div>
        </div>
        <div className="absolute -bottom-1 right-0 h-3 w-5 rounded-full bg-gradient-to-br from-[#f6d68a] to-[#d4af37] blur-[1px] dark:from-[#b17926] dark:to-[#f2cf6f]" />
      </div>
    </div>
  );
}
