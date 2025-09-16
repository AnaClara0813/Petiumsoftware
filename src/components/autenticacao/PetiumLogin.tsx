import React, { useState } from 'react';
import { Eye, EyeOff, Lock, LockKeyhole, Mail } from 'lucide-react';
import { Input } from '../ui/input';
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
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 800));

      if (!email || !password) {
        setError('Informe e-mail e senha para continuar.');
        return;
      }

      onLogin();
    } catch (submissionError) {
      console.error(submissionError);
      setError('Não foi possível acessar o PETIUM agora. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFillDemoAccess = () => {
    setEmail('demo@petium.com');
    setPassword('petium123');
  };

  return (
    <div className="min-h-screen bg-[#f6f0e4] text-[#2f2414]">
      <div className="flex min-h-screen flex-col md:flex-row">
        <div className="relative h-56 w-full overflow-hidden bg-[#e3d6bc] md:h-auto md:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1525253086316-d0c936c814f8?auto=format&fit=crop&w=1600&q=80"
            alt="Cachorro sorridente em um ambiente acolhedor"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1d140a]/45 via-[#1d140a]/15 to-transparent" />
          <div className="absolute bottom-10 left-8 max-w-xs space-y-2 text-white drop-shadow-lg">
            <p className="text-sm uppercase tracking-[0.3em] text-white/80">Conexão verdadeira</p>
            <p className="text-lg font-semibold leading-snug">
              Pets felizes, gestores confiantes e experiências premium todos os dias.
            </p>
          </div>
        </div>

        <div className="flex w-full items-center justify-center px-6 py-12 md:w-1/2 lg:px-16">
          <div className="w-full max-w-[420px]">
            <div className="rounded-[32px] bg-[#fffdf7] p-10 shadow-[0_28px_80px_rgba(214,160,64,0.22)]">
              <div className="flex justify-end">
                <PetiumLogo size="sm" className="text-right" />
              </div>

              <div className="mt-10 space-y-3">
                <h1 className="text-3xl font-semibold leading-tight">Bem-vindo de volta ao PETIUM!</h1>
                <p className="text-base text-[#6f5b3c]">
                  Gestão inteligente, carinho e luxo para o seu petshop.
                </p>
                <p className="text-sm font-medium text-[#d6a040]">Feito com 🐾 em Goiás para petshops incríveis!</p>
              </div>

              <form onSubmit={handleSubmit} className="mt-10 space-y-10">
                <div className="space-y-6">
                  {error && (
                    <div
                      role="alert"
                      className="rounded-2xl border border-[#f1c5b9] bg-[#fdf0ed] px-4 py-3 text-sm text-[#8f3a2b]"
                    >
                      {error}
                    </div>
                  )}

                  <div className="space-y-3">
                    <label htmlFor="email" className="text-sm font-semibold text-[#3d2e1a]">
                      E-mail
                    </label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#b6a37e]" />
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="voce@petium.com"
                        autoComplete="email"
                        required
                        className="h-12 rounded-2xl border-[#eadfc8] bg-white pl-12 text-base text-[#2f2414] placeholder:text-[#b6a37e] transition-none focus-visible:border-[#d6a040] focus-visible:ring-[#d6a040]/25"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label htmlFor="password" className="text-sm font-semibold text-[#3d2e1a]">
                      Senha
                    </label>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#b6a37e]" />
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="Sua senha ultra segura"
                        autoComplete="current-password"
                        required
                        className="h-12 rounded-2xl border-[#eadfc8] bg-white pl-12 pr-12 text-base text-[#2f2414] placeholder:text-[#b6a37e] transition-none focus-visible:border-[#d6a040] focus-visible:ring-[#d6a040]/25"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((current) => !current)}
                        aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-[#a9894b] hover:text-[#7b6232] focus:outline-none focus:ring-2 focus:ring-[#d6a040]/30 focus:ring-offset-2 focus:ring-offset-white"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {onGoToRecovery && (
                      <div className="text-right">
                        <button
                          type="button"
                          onClick={onGoToRecovery}
                          className="text-sm font-medium text-[#a9894b] underline-offset-4 hover:underline focus:outline-none focus:ring-2 focus:ring-[#d6a040]/30 focus:ring-offset-2 focus:ring-offset-[#fffdf7]"
                        >
                          Esqueceu sua senha?
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex h-12 w-full items-center justify-center rounded-full bg-[#d6a040] text-base font-semibold text-white shadow-[0_18px_38px_rgba(214,160,64,0.28)] focus:outline-none focus:ring-2 focus:ring-[#d6a040]/35 focus:ring-offset-2 focus:ring-offset-[#fffdf7] disabled:opacity-60"
                  >
                    {isLoading ? 'Entrando...' : 'Entrar'}
                  </button>

                  {onGoToCadastro && (
                    <button
                      type="button"
                      onClick={onGoToCadastro}
                      className="mx-auto block text-sm font-semibold text-[#b38b3d] hover:text-[#8c723c] focus:outline-none focus:ring-2 focus:ring-[#d6a040]/30 focus:ring-offset-2 focus:ring-offset-[#fffdf7]"
                    >
                      Criar conta e viver a experiência completa
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-[#eadfc8] bg-[#fefaf1] px-4 py-3 text-sm text-[#6f5b3c]">
                  <LockKeyhole className="h-5 w-5 text-[#d6a040]" aria-hidden="true" />
                  <p>Seus dados protegidos com criptografia bancária.</p>
                </div>
              </form>

              <div className="mt-10 space-y-4 rounded-2xl border border-dashed border-[#d6a040]/60 bg-[#fff9ec] p-6">
                <h2 className="text-lg font-semibold text-[#2f2414]">Acesse o PETIUM sem compromisso</h2>
                <p className="text-sm text-[#6f5b3c]">
                  Faça um tour interativo e experimente a rotina de um petshop premium.
                </p>
                <div className="space-y-3">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b6a37e]">
                      E-mail demonstração
                    </label>
                    <Input
                      readOnly
                      defaultValue="demo@petium.com"
                      className="h-11 cursor-text rounded-2xl border-[#eadfc8] bg-white/90 px-4 text-sm text-[#2f2414] transition-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b6a37e]">Senha demonstração</label>
                    <Input
                      readOnly
                      type="text"
                      defaultValue="petium123"
                      className="h-11 cursor-text rounded-2xl border-[#eadfc8] bg-white/90 px-4 text-sm text-[#2f2414] transition-none"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleFillDemoAccess}
                  className="w-full rounded-full border border-[#d6a040] px-6 py-3 text-sm font-semibold text-[#d6a040] hover:bg-[#d6a040] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#d6a040]/30 focus:ring-offset-2 focus:ring-offset-[#fff9ec]"
                >
                  Preencher com dados de demonstração
                </button>
                <p className="text-xs text-[#6f5b3c]">
                  Sem compromisso: explore agendamentos inteligentes, encantamento VIP e relatórios sofisticados.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
