import React from 'react';
import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  CheckCircle,
  HandCoins,
  Heart,
  LineChart,
  Megaphone,
  PawPrint,
  Play,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface PetiumLandingPageProps {
  onLogin: () => void;
  onSignup: () => void;
}

type IconType = React.ComponentType<{ className?: string }>;

const segments = [
  {
    name: 'Banho & Tosa',
    slug: 'banho-tosa',
    description: 'Organize checklists, fichas e agenda visual em tempo real.'
  },
  {
    name: 'Hotel Pet',
    slug: 'hotel-pet',
    description: 'Controle hospedagens, bem-estar e comunicação com os tutores.'
  },
  {
    name: 'Pet Shop Boutique',
    slug: 'pet-shop-boutique',
    description: 'Experiência premium na vitrine, estoque inteligente e marketing segmentado.'
  },
  {
    name: 'Multi-unidades',
    slug: 'multi-unidades',
    description: 'Governança, indicadores e padrões replicáveis para redes completas.'
  }
];

const heroHighlights = [
  'Gestão confiável para cada etapa do cuidado pet.',
  'Segurança de dados com criptografia e servidores no Brasil.',
  'Relatórios que você entende e suporte local dedicado.'
];

const structuredBenefits: {
  id: string;
  badge: string;
  title: string;
  description: string;
  icon: IconType;
  bullets: { icon: IconType; label: string; detail: string }[];
}[] = [
  {
    id: 'encante',
    badge: 'Encante seus clientes',
    title: 'Experiências memoráveis em cada visita',
    description:
      'Fidelize tutores com jornadas fluidas, comunicação personalizada e benefícios exclusivos.',
    icon: Sparkles,
    bullets: [
      {
        icon: Heart,
        label: 'Programas de fidelidade',
        detail: 'Crie pacotes VIP, carteirinhas digitais e recompensas automáticas.'
      },
      {
        icon: Megaphone,
        label: 'Portal do tutor',
        detail: 'Check-in digital, confirmação de serviços e fotos instantâneas do pet.'
      },
      {
        icon: Users,
        label: 'Campanhas inteligentes',
        detail: 'Segmentação por perfil, mensagens humanizadas e disparos em 1 clique.'
      }
    ]
  },
  {
    id: 'simplifique',
    badge: 'Simplifique suas operações',
    title: 'Rotina coordenada, equipe focada',
    description:
      'Automatize processos críticos, elimine papelada e visualize tudo em painéis intuitivos.',
    icon: ShieldCheck,
    bullets: [
      {
        icon: CalendarCheck,
        label: 'Agendamento online',
        detail: 'Agenda 24/7 com confirmação automática e filas inteligentes.'
      },
      {
        icon: PawPrint,
        label: 'Controle de pets e tutores',
        detail: 'Históricos clínicos, preferências e anexos centralizados.'
      },
      {
        icon: ShieldCheck,
        label: 'Fluxo seguro',
        detail: 'Checklists operacionais, etiquetas e assinatura digital dos tutores.'
      }
    ]
  },
  {
    id: 'cresca',
    badge: 'Aumente seu faturamento',
    title: 'Inteligência de negócios em tempo real',
    description:
      'Transforme dados em oportunidades com indicadores claros e estratégias de upsell.',
    icon: TrendingUp,
    bullets: [
      {
        icon: BarChart3,
        label: 'Insights acionáveis',
        detail: 'Dashboards prontos para decisões rápidas e reuniões de resultado.'
      },
      {
        icon: LineChart,
        label: 'Planos e assinaturas',
        detail: 'Automatize mensalidades, cobranças recorrentes e renovações.'
      },
      {
        icon: HandCoins,
        label: 'Upsell facilitado',
        detail: 'Sugestões de serviços complementares no PDV e no portal do tutor.'
      }
    ]
  }
];

const testimonials = [
  {
    quote:
      'O PETIUM transformou a rotina do nosso time. Em poucas semanas os tutores perceberam a diferença na comunicação e a equipe ficou livre para cuidar melhor dos animais.',
    name: 'Ana Souza',
    role: 'Fundadora',
    business: 'Pet Spa AuAu • São Paulo/SP'
  },
  {
    quote:
      'Com os relatórios que o sistema entrega eu sei exatamente quais planos vender em cada unidade. Crescemos 27% em serviços extras no último trimestre.',
    name: 'Ricardo Menezes',
    role: 'CEO',
    business: 'Rede Patas & Cia • Curitiba/PR'
  },
  {
    quote:
      'A equipe de suporte local entende o dia a dia de um hotel pet. Eles configuraram tudo para a alta temporada e hoje fazemos check-in digital em minutos.',
    name: 'Juliana Torres',
    role: 'Gestora de Operações',
    business: 'Hotel Pet Feliz • Rio de Janeiro/RJ'
  }
];

const impactNumbers = [
  {
    value: '12.500+',
    label: 'pets gerenciados',
    detail: 'em petshops que confiam no PETIUM'
  },
  {
    value: '98%',
    label: 'satisfação dos tutores',
    detail: 'com o portal e notificações em tempo real'
  },
  {
    value: '2h',
    label: 'tempo médio de suporte',
    detail: 'com especialistas locais e atendimento humanizado'
  }
];

const partnerLogos = ['Pet Glam', 'Auau Resort', 'CãoFofo Club', 'Golden Paw Center', 'Vet & Spa Prime'];

export function PetiumLandingPage({ onLogin, onSignup }: PetiumLandingPageProps) {
  const handleLoginSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen bg-[#fbf9f4] text-slate-900">
      <header className="sticky top-0 z-40 border-b border-amber-100/60 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-6 px-6">
          <div className="flex items-center gap-10">
            <PetiumLogoMark />
            <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 lg:flex">
              {segments.map((segment) => (
                <a
                  key={segment.slug}
                  className="transition-colors hover:text-slate-900"
                  href={`#segment-${segment.slug}`}
                >
                  {segment.name}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              className="hidden text-sm font-semibold text-slate-600 hover:text-slate-900 lg:inline-flex"
              onClick={onLogin}
            >
              Área do cliente
            </Button>
            <Button
              variant="outline"
              className="border-amber-500/50 text-amber-700 hover:border-amber-500 hover:bg-amber-50"
              onClick={onSignup}
            >
              Conheça Planos
            </Button>
            <Button className="hidden shadow-lg lg:inline-flex" onClick={onLogin}>
              Solicitar Demonstração
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden px-6 pb-24 pt-28">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-[#fdf5e6] to-transparent" />
          <div className="absolute -right-32 top-12 -z-10 h-72 w-72 rounded-full bg-amber-200/50 blur-3xl" />
          <div className="absolute -bottom-20 left-10 -z-10 h-64 w-64 rounded-full bg-amber-100/60 blur-2xl" />

          <div className="mx-auto grid max-w-6xl items-start gap-16 lg:grid-cols-[1.15fr_minmax(0,0.85fr)]">
            <div className="space-y-10">
              <div className="inline-flex items-center gap-3 rounded-full bg-amber-100/80 px-5 py-2 text-sm font-semibold text-amber-700">
                <Sparkles className="h-4 w-4" /> Plataforma premium para serviços pet
              </div>
              <div className="space-y-6">
                <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
                  Gestão confiável para encantar tutores e multiplicar resultados.
                </h1>
                <p className="max-w-2xl text-lg text-slate-600">
                  O PETIUM oferece uma experiência de alto padrão inspirada nos melhores softwares globais, com dados seguros, relatórios claros e suporte local que entende a realidade do seu negócio pet.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  {segments.map((segment) => (
                    <Badge
                      key={segment.slug}
                      variant="outline"
                      className="border-amber-200/70 bg-white/60 text-[13px] font-semibold text-amber-700"
                    >
                      {segment.name}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button className="h-12 px-8 text-base" onClick={onSignup}>
                  Conheça Planos
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  className="h-12 border-amber-500/50 px-8 text-base text-amber-700 hover:border-amber-500 hover:bg-amber-50"
                  onClick={onLogin}
                >
                  Solicitar Demonstração
                  <Play className="h-4 w-4" />
                </Button>
              </div>

              <ul className="space-y-3 text-base text-slate-600">
                {heroHighlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <CheckCircle className="mt-1 h-5 w-5 text-amber-600" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="grid gap-6 pt-6 sm:grid-cols-2">
                {impactNumbers.map((item) => (
                  <Card key={item.label} className="border-none bg-white/80 shadow-[0_18px_40px_-20px_rgba(184,134,11,0.45)]">
                    <CardContent className="space-y-1 p-6">
                      <div className="text-3xl font-bold text-amber-700">{item.value}</div>
                      <div className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-500">
                        {item.label}
                      </div>
                      <p className="text-sm text-slate-500">{item.detail}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-6 border-t border-amber-100/80 pt-6">
                <span className="text-sm font-semibold uppercase tracking-[0.32em] text-amber-600">
                  Clientes PETIUM
                </span>
                <div className="flex flex-wrap gap-4">
                  {partnerLogos.map((logo) => (
                    <div
                      key={logo}
                      className="rounded-full border border-amber-100 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm"
                    >
                      {logo}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <Card className="border-none bg-white/90 shadow-[0_30px_60px_-35px_rgba(160,82,45,0.65)] backdrop-blur">
                <CardContent className="space-y-6 p-8">
                  <div className="space-y-2">
                    <Badge className="bg-amber-500 text-white">Acesso seguro</Badge>
                    <div>
                      <h2 className="text-2xl font-semibold text-slate-900">Entre no PETIUM</h2>
                      <p className="text-sm text-slate-600">
                        Bem-vindo de volta! Conecte-se para acompanhar sua operação ou conheça a demo guiada.
                      </p>
                    </div>
                  </div>
                  <form className="space-y-5" onSubmit={handleLoginSubmit}>
                    <div className="space-y-2">
                      <Label htmlFor="email">E-mail profissional</Label>
                      <Input id="email" type="email" placeholder="voce@petshop.com.br" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Senha</Label>
                      <Input id="password" type="password" placeholder="••••••••" required />
                    </div>
                    <Button type="submit" className="w-full">
                      Entrar com minha conta
                    </Button>
                  </form>
                  <div className="grid gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full border-amber-400/60 text-amber-700 hover:border-amber-500 hover:bg-amber-50"
                      onClick={onLogin}
                    >
                      Preencher dados demo
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      className="w-full text-slate-600 hover:text-amber-700"
                      onClick={onSignup}
                    >
                      Ainda não tem conta? Conheça nossos planos
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <div className="relative overflow-hidden rounded-3xl border border-amber-100 shadow-[0_30px_60px_-40px_rgba(218,165,32,0.7)]">
                <img
                  src="https://images.unsplash.com/photo-1558944351-c0d1f6d06fac?auto=format&fit=crop&w=900&q=80"
                  alt="Profissional de pet shop sorrindo ao lado de um cachorro feliz"
                  className="h-60 w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent" />
                <div className="absolute bottom-5 left-6 text-white">
                  <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em]">
                    <ShieldCheck className="h-4 w-4" /> Gestão premium
                  </div>
                  <p className="mt-2 max-w-xs text-sm font-medium text-white/80">
                    Time PETIUM acompanhando a operação de um hotel pet parceiro.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="segmentos" className="px-6 py-20">
          <div className="mx-auto max-w-6xl space-y-12">
            <div className="max-w-3xl">
              <Badge variant="secondary" className="mb-4 bg-amber-100 text-amber-800">
                Segmentos que o PETIUM domina
              </Badge>
              <h2 className="text-3xl font-bold text-slate-900">
                Uma plataforma, diferentes modelos de negócio
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Ajuste fluxos, indicadores e permissões para cada unidade sem perder o padrão de atendimento premium.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {segments.map((segment) => (
                <Card
                  key={segment.slug}
                  id={`segment-${segment.slug}`}
                  className="border border-amber-100 bg-white/80 shadow-[0_18px_38px_-28px_rgba(205,127,50,0.55)]"
                >
                  <CardContent className="space-y-3 p-6">
                    <div className="flex items-center gap-3">
                      <Badge className="bg-amber-500 text-white">{segment.name}</Badge>
                    </div>
                    <p className="text-sm text-slate-600">{segment.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="beneficios" className="bg-white/60 px-6 py-20">
          <div className="mx-auto max-w-6xl space-y-12">
            <div className="max-w-3xl">
              <Badge variant="secondary" className="mb-4 bg-amber-100 text-amber-800">
                Benefícios estruturados
              </Badge>
              <h2 className="text-3xl font-bold text-slate-900">
                Clareza para encantar, eficiência para operar, inteligência para crescer
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Cada bloco do PETIUM foi construído com gestores de petshops de todo o Brasil para entregar uma experiência premium.
              </p>
            </div>

            <div className="grid gap-10 lg:grid-cols-3">
              {structuredBenefits.map((section) => (
                <Card
                  key={section.id}
                  id={section.id}
                  className="flex flex-col border border-amber-100 bg-white/80 shadow-[0_24px_50px_-32px_rgba(184,134,11,0.55)]"
                >
                  <CardContent className="flex h-full flex-col gap-6 p-8">
                    <div className="flex items-center gap-3">
                      <section.icon className="h-6 w-6 text-amber-600" />
                      <Badge className="bg-amber-500 text-white">{section.badge}</Badge>
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold text-slate-900">{section.title}</h3>
                      <p className="mt-3 text-sm text-slate-600">{section.description}</p>
                    </div>
                    <ul className="space-y-4 text-sm text-slate-600">
                      {section.bullets.map((item) => (
                        <li key={item.label} className="flex gap-3">
                          <item.icon className="mt-0.5 h-5 w-5 text-amber-600" />
                          <div>
                            <p className="font-semibold text-slate-800">{item.label}</p>
                            <p className="text-slate-600">{item.detail}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="prova-social" className="px-6 py-20">
          <div className="mx-auto max-w-6xl space-y-14">
            <div className="grid gap-12 lg:grid-cols-[1.1fr_minmax(0,0.9fr)]">
              <div className="space-y-6">
                <Badge variant="secondary" className="bg-amber-100 text-amber-800">
                  Prova social
                </Badge>
                <h2 className="text-3xl font-bold text-slate-900">
                  Escolhido por quem vive o universo pet todos os dias
                </h2>
                <p className="text-lg text-slate-600">
                  Dados transparentes, depoimentos reais e cases que mostram como a plataforma entrega credibilidade e resultado.
                </p>
                <div className="grid gap-6 sm:grid-cols-3">
                  {impactNumbers.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-3xl border border-amber-100 bg-white/80 p-6 text-center shadow-[0_18px_40px_-32px_rgba(218,165,32,0.6)]"
                    >
                      <div className="text-3xl font-bold text-amber-700">{item.value}</div>
                      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                        {item.label}
                      </p>
                      <p className="mt-3 text-sm text-slate-500">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-6">
                {testimonials.map((testimonial) => (
                  <Card
                    key={testimonial.name}
                    className="border border-amber-100 bg-white/90 shadow-[0_26px_55px_-34px_rgba(160,82,45,0.55)]"
                  >
                    <CardContent className="space-y-4 p-6">
                      <Quote className="h-6 w-6 text-amber-500" />
                      <p className="text-base text-slate-700">{testimonial.quote}</p>
                      <div className="flex items-center gap-2 text-amber-500">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <Star key={index} className="h-4 w-4 fill-amber-500 text-amber-500" />
                        ))}
                      </div>
                      <div className="text-sm font-semibold text-slate-900">
                        {testimonial.name} • {testimonial.role}
                      </div>
                      <p className="text-xs uppercase tracking-[0.25em] text-slate-500">{testimonial.business}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 px-6 py-20 text-white">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 text-center">
            <div className="space-y-4">
              <Badge variant="secondary" className="bg-white/15 text-white">
                Pronto para começar?
              </Badge>
              <h2 className="text-3xl font-bold sm:text-4xl">
                Tenha uma operação pet com padrão premium e previsível
              </h2>
              <p className="max-w-3xl text-lg text-white/80">
                Nossa equipe acompanha toda a implementação, importa seus dados com segurança e garante que cada colaborador saiba usar o PETIUM desde o primeiro dia.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                variant="secondary"
                className="h-12 bg-white text-amber-700 hover:bg-white/90"
                onClick={onSignup}
              >
                Conheça os planos
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="h-12 border-white px-8 text-white hover:bg-white/10"
                onClick={onLogin}
              >
                Solicitar demonstração guiada
                <Play className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/80">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" /> Segurança de dados auditada
              </div>
              <div className="flex items-center gap-2">
                <LineChart className="h-4 w-4" /> Relatórios que você entende
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" /> Suporte local especializado
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-amber-100 bg-white/80 px-6 py-12">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="space-y-4">
              <PetiumLogoMark />
              <p className="text-sm text-slate-600">
                PETIUM é a plataforma completa para quem deseja entregar experiências inesquecíveis no mundo pet com gestão moderna e confiável.
              </p>
            </div>
            <div className="space-y-3 text-sm text-slate-600">
              <h4 className="text-base font-semibold text-slate-900">Produto</h4>
              <a className="block hover:text-amber-700" href="#beneficios">
                Funcionalidades
              </a>
              <button className="block text-left hover:text-amber-700" onClick={onSignup}>
                Planos e preços
              </button>
              <button className="block text-left hover:text-amber-700" onClick={onLogin}>
                Solicitar demonstração
              </button>
              <span>API & Integrações</span>
            </div>
            <div className="space-y-3 text-sm text-slate-600">
              <h4 className="text-base font-semibold text-slate-900">Suporte</h4>
              <span>Central de ajuda</span>
              <span>Suporte local</span>
              <span>Treinamentos ao vivo</span>
              <span>Status do sistema</span>
            </div>
            <div className="space-y-3 text-sm text-slate-600">
              <h4 className="text-base font-semibold text-slate-900">Legal</h4>
              <span>Termos de uso</span>
              <span>Política de privacidade</span>
              <span>LGPD e proteção de dados</span>
              <span>Cookies</span>
            </div>
          </div>
          <div className="flex flex-col gap-4 border-t border-amber-100 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} PETIUM. Todos os direitos reservados.</span>
            <div className="flex flex-wrap items-center gap-4">
              <span>CNPJ: 00.000.000/0001-00</span>
              <span>•</span>
              <span>Versão 3.0.0</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function PetiumLogoMark() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 text-white shadow-[0_12px_30px_-16px_rgba(205,127,50,0.8)]">
        <PawPrint className="h-5 w-5" />
      </div>
      <div className="leading-tight">
        <p className="text-xl font-bold text-slate-900">PETIUM</p>
        <p className="text-xs uppercase tracking-[0.3em] text-amber-600">Premium Pet Suite</p>
      </div>
    </div>
  );
}
