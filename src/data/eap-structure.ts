import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  AlertTriangle,
  Banknote,
  BarChart3,
  BellRing,
  BookOpen,
  Calendar,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Cloud,
  Clock,
  FileText,
  Filter,
  GitBranch,
  Globe,
  GraduationCap,
  LayoutDashboard,
  Layers,
  LifeBuoy,
  Monitor,
  Package,
  PackageCheck,
  PawPrint,
  PlayCircle,
  RefreshCcw,
  Search,
  Server,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Target,
  TrendingUp,
  Users
} from 'lucide-react';

export interface EapHighlight {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface EapSubmodule {
  id: string;
  label: string;
  description: string;
  highlights: EapHighlight[];
  quickActions: string[];
  bestPractices: string[];
}

export interface EapModule {
  id: string;
  label: string;
  description: string;
  icon: LucideIcon;
  submodules: EapSubmodule[];
}

export const eapModules: EapModule[] = [
  {
    id: 'cadastro-controle',
    label: 'Cadastro e Controle',
    description:
      'Centralize o cadastro de clientes e pets com processos seguros e rastreáveis.',
    icon: Users,
    submodules: [
      {
        id: 'cadastro-clientes',
        label: 'Cadastro de clientes',
        description:
          'Registro completo de tutores, com dados de contato, preferências e autorizações em um fluxo guiado.',
        highlights: [
          {
            title: 'Ficha única do tutor',
            description:
              'Colete informações pessoais, contatos e preferências em uma única tela estruturada.',
            icon: ClipboardList
          },
          {
            title: 'Validação automática',
            description:
              'Campos obrigatórios, máscaras e avisos garantem dados consistentes desde o primeiro cadastro.',
            icon: ShieldCheck
          },
          {
            title: 'Histórico centralizado',
            description:
              'Acompanhe interações, pets vinculados e documentos anexados em tempo real.',
            icon: CalendarClock
          }
        ],
        quickActions: [
          'Cadastrar novo cliente',
          'Importar dados dos clientes via planilha',
          'Gerar ficha cadastral em PDF'
        ],
        bestPractices: [
          'Atualize dados de contato a cada visita',
          'Anexe termos de consentimento digitalizados',
          'Utilize tags para segmentar perfis de clientes'
        ]
      },
      {
        id: 'cadastro-pets',
        label: 'Cadastro de pets',
        description:
          'Cadastre rapidamente informações clínicas e comportamentais de cada animal vinculado ao tutor.',
        highlights: [
          {
            title: 'Identificação completa',
            description:
              'Registre raça, porte, vacinação, restrições e observações prioritárias.',
            icon: PawPrint
          },
          {
            title: 'Vínculo com tutor',
            description:
              'Associe cada pet ao responsável e visualize múltiplos animais por cliente.',
            icon: Users
          },
          {
            title: 'Documentos de saúde',
            description:
              'Armazene laudos, carteirinhas e anexos clínicos com versionamento.',
            icon: FileText
          }
        ],
        quickActions: [
          'Cadastrar novo pet',
          'Adicionar vacinação ou condição médica',
          'Imprimir carteirinha do pet'
        ],
        bestPractices: [
          'Mantenha fotos atualizadas para rápida identificação',
          'Registre alergias e restrições no campo de alertas',
          'Revise dados do pet em toda consulta'
        ]
      },
      {
        id: 'consulta-atualizacao',
        label: 'Consulta e atualização de clientes/pets',
        description:
          'Localize fichas com filtros avançados e mantenha dados sempre atualizados.',
        highlights: [
          {
            title: 'Busca avançada',
            description:
              'Filtre por nome, documento, pet ou tags para encontrar registros em segundos.',
            icon: Search
          },
          {
            title: 'Atualização guiada',
            description:
              'Fluxo assistido indica campos prioritários para revisão ou complementação.',
            icon: RefreshCcw
          },
          {
            title: 'Alertas proativos',
            description:
              'Receba lembretes sobre documentos vencidos, vacinas ou dados desatualizados.',
            icon: BellRing
          }
        ],
        quickActions: [
          'Pesquisar cliente ou pet',
          'Atualizar informações de contato',
          'Registrar nova observação no cadastro'
        ],
        bestPractices: [
          'Defina responsáveis por revisar cadastros críticos',
          'Use comentários internos para registrar orientações',
          'Ative notificações de revisão periódica'
        ]
      },
      {
        id: 'exclusao-cadastro',
        label: 'Exclusão de cadastro',
        description:
          'Fluxo seguro para anonimização ou exclusão definitiva, com rastreabilidade completa.',
        highlights: [
          {
            title: 'Fluxo controlado',
            description:
              'Solicitações passam por aprovação com registro de responsáveis e motivo.',
            icon: ShieldCheck
          },
          {
            title: 'Anonimização inteligente',
            description:
              'Dados são mascarados mantendo indicadores agregados disponíveis.',
            icon: Layers
          },
          {
            title: 'Log de atividades',
            description:
              'Histórico das exclusões fica disponível para auditoria e compliance.',
            icon: Activity
          }
        ],
        quickActions: [
          'Solicitar exclusão de cadastro',
          'Consultar pedidos pendentes',
          'Exportar log de exclusões'
        ],
        bestPractices: [
          'Validar pendências financeiras antes da exclusão',
          'Comunicar o cliente sobre prazos e políticas de dados',
          'Registrar justificativa e responsável pela ação'
        ]
      }
    ]
  },
  {
    id: 'gerenciamento-servicos',
    label: 'Gerenciamento de Serviços',
    description:
      'Planeje, agende e acompanhe serviços do PETSOFT com visão ponta a ponta.',
    icon: ClipboardCheck,
    submodules: [
      {
        id: 'cadastro-servicos',
        label: 'Cadastro de serviços',
        description:
          'Defina catálogo de serviços com regras de execução, duração e materiais necessários.',
        highlights: [
          {
            title: 'Modelos configuráveis',
            description:
              'Crie serviços com duração, equipe mínima, materiais e preços sugeridos.',
            icon: Settings
          },
          {
            title: 'Checklist de execução',
            description:
              'Configure checklists obrigatórios para garantir padrão de qualidade.',
            icon: ClipboardList
          },
          {
            title: 'Integração com estoque',
            description:
              'Reserve automaticamente itens críticos ao confirmar um serviço.',
            icon: PackageCheck
          }
        ],
        quickActions: [
          'Cadastrar novo serviço',
          'Duplicar serviço existente',
          'Atualizar preço ou duração'
        ],
        bestPractices: [
          'Revisar o catálogo a cada trimestre',
          'Associar competências exigidas para cada serviço',
          'Incluir instruções visuais para a equipe'
        ]
      },
      {
        id: 'agendamento-servicos',
        label: 'Agendamento de serviços',
        description:
          'Planeje atendimentos com visão diária, semanal e gestão de recursos.',
        highlights: [
          {
            title: 'Agenda integrada',
            description:
              'Visualização por equipe, sala ou recurso com arraste intuitivo.',
            icon: Calendar
          },
          {
            title: 'Confirmação automática',
            description:
              'Envie confirmações e lembretes personalizados por e-mail ou SMS.',
            icon: BellRing
          },
          {
            title: 'Gestão de conflitos',
            description:
              'Bloqueios e regras evitam overbooking e duplicidade de profissionais.',
            icon: ShieldCheck
          }
        ],
        quickActions: [
          'Agendar novo serviço',
          'Reenviar confirmação ao cliente',
          'Visualizar agenda da equipe'
        ],
        bestPractices: [
          'Definir horários de bloqueio para manutenção',
          'Utilizar cores por tipo de serviço',
          'Verificar disponibilidade de recursos antes de confirmar'
        ]
      },
      {
        id: 'execucao-cancelamento-reagendamento',
        label: 'Execução/cancelamento/reagendamento',
        description:
          'Controle status do serviço, registre ocorrências e trate remarcações com rapidez.',
        highlights: [
          {
            title: 'Check-in ágil',
            description:
              'Registre chegada do cliente com um clique e atualize status em tempo real.',
            icon: CheckCircle2
          },
          {
            title: 'Fluxo de cancelamento',
            description:
              'Motivos padronizados alimentam indicadores e reduzem perdas recorrentes.',
            icon: RefreshCcw
          },
          {
            title: 'Reagendamento guiado',
            description:
              'Sugestão automática de novos horários conforme disponibilidade da equipe.',
            icon: CalendarClock
          }
        ],
        quickActions: [
          'Registrar início do serviço',
          'Cancelar com justificativa',
          'Propor novo horário ao cliente'
        ],
        bestPractices: [
          'Registrar fotos ou notas durante a execução',
          'Informar cliente sobre políticas de cancelamento',
          'Acompanhar tempo médio entre reagendamentos'
        ]
      },
      {
        id: 'relatorios-servicos-realizados',
        label: 'Relatórios de serviços realizados',
        description:
          'Analise volume, receita e satisfação dos serviços executados.',
        highlights: [
          {
            title: 'Indicadores de produtividade',
            description:
              'Compare serviços realizados versus previstos por período.',
            icon: BarChart3
          },
          {
            title: 'Ticket médio por serviço',
            description:
              'Visualize faturamento por tipo e profissional responsável.',
            icon: TrendingUp
          },
          {
            title: 'Feedback consolidado',
            description:
              'Integre avaliações dos clientes diretamente ao relatório.',
            icon: FileText
          }
        ],
        quickActions: [
          'Gerar relatório mensal',
          'Exportar dados para BI',
          'Compartilhar insights com a equipe'
        ],
        bestPractices: [
          'Monitorar cancelamentos recorrentes',
          'Identificar serviços com maior margem',
          'Relacionar indicadores com campanhas sazonais'
        ]
      }
    ]
  },
  {
    id: 'controle-estoque',
    label: 'Controle de Estoque',
    description:
      'Garanta disponibilidade e rastreabilidade dos produtos utilizados no dia a dia.',
    icon: Package,
    submodules: [
      {
        id: 'cadastro-produtos',
        label: 'Cadastro de produtos',
        description:
          'Catalogação detalhada de itens, fornecedores, custos e unidades de medida.',
        highlights: [
          {
            title: 'Classificação completa',
            description:
              'Organize por categoria, lote, validade e aplicações clínicas.',
            icon: Layers
          },
          {
            title: 'Ficha de fornecedores',
            description:
              'Associe contatos, prazos e condições comerciais para cada item.',
            icon: Users
          },
          {
            title: 'Controle de preços',
            description:
              'Registre custo médio, preço de venda e margem desejada.',
            icon: TrendingUp
          }
        ],
        quickActions: [
          'Cadastrar novo produto',
          'Atualizar fornecedor preferencial',
          'Registrar preço promocional'
        ],
        bestPractices: [
          'Revisar produtos inativos trimestralmente',
          'Anexar fichas técnicas ou manuais',
          'Configurar unidades de medida padronizadas'
        ]
      },
      {
        id: 'entrada-saida-produtos',
        label: 'Entrada e saída de produtos',
        description:
          'Controle movimentações com rastreabilidade por lote, validade e responsável.',
        highlights: [
          {
            title: 'Entrada guiada',
            description:
              'Conferência de notas, lotes e validade com leitura assistida.',
            icon: ClipboardCheck
          },
          {
            title: 'Saída inteligente',
            description:
              'Sugestão automática prioriza utilização do estoque mais antigo (PEPS).',
            icon: RefreshCcw
          },
          {
            title: 'Auditoria completa',
            description:
              'Logs registram responsáveis, data e motivo de cada movimentação.',
            icon: Activity
          }
        ],
        quickActions: [
          'Registrar entrada de produtos',
          'Lançar consumo em um serviço',
          'Realizar ajuste de estoque'
        ],
        bestPractices: [
          'Conciliar estoque físico e sistêmico semanalmente',
          'Usar justificativas padronizadas em ajustes',
          'Treinar equipe para registrar saídas em tempo real'
        ]
      },
      {
        id: 'alerta-estoque-minimo',
        label: 'Alerta de estoque mínimo',
        description:
          'Monitore itens críticos e antecipe reposições com alertas configuráveis.',
        highlights: [
          {
            title: 'Alertas configuráveis',
            description:
              'Defina limites por produto, categoria ou fornecedor estratégico.',
            icon: BellRing
          },
          {
            title: 'Painel de criticidade',
            description:
              'Visualização por cores indica risco iminente de ruptura.',
            icon: AlertTriangle
          },
          {
            title: 'Sugestão de compra',
            description:
              'Projeções usam consumo histórico e agenda futura.',
            icon: TrendingUp
          }
        ],
        quickActions: [
          'Configurar nível mínimo por produto',
          'Gerar lista de compra sugerida',
          'Enviar alerta para o responsável'
        ],
        bestPractices: [
          'Revisar parâmetros a cada mudança de demanda',
          'Alinhar limites com fornecedores estratégicos',
          'Validar alertas durante reuniões semanais'
        ]
      },
      {
        id: 'relatorio-estoque',
        label: 'Relatório de estoque',
        description:
          'Visão consolidada de saldo, giro, perdas e custos financeiros.',
        highlights: [
          {
            title: 'Giro por período',
            description:
              'Compreenda velocidade de consumo e itens parados.',
            icon: BarChart3
          },
          {
            title: 'Inventário valorizado',
            description:
              'Calcule valor financeiro do estoque por centro de custo.',
            icon: Banknote
          },
          {
            title: 'Indicadores de perdas',
            description:
              'Acompanhe vencimentos, avarias e ajustes críticos.',
            icon: Activity
          }
        ],
        quickActions: [
          'Gerar relatório de giro',
          'Exportar inventário consolidado',
          'Auditar perdas do mês'
        ],
        bestPractices: [
          'Comparar giro com metas de compras',
          'Planejar inventário rotativo por categoria',
          'Compartilhar resultados com financeiro'
        ]
      }
    ]
  },
  {
    id: 'vendas',
    label: 'Vendas',
    description:
      'Potencialize as vendas e mantenha o controle financeiro totalmente integrado.',
    icon: ShoppingCart,
    submodules: [
      {
        id: 'registro-vendas',
        label: 'Registro de vendas',
        description:
          'Registre vendas presenciais ou online com acompanhamento completo de pagamento.',
        highlights: [
          {
            title: 'Carrinho integrado',
            description:
              'Associe serviços, produtos e combos em uma única venda.',
            icon: ShoppingCart
          },
          {
            title: 'Identificação do cliente',
            description:
              'Vincule a venda ao cadastro para programas de fidelidade.',
            icon: Users
          },
          {
            title: 'Status de pagamento',
            description:
              'Controle parcelas, formas de pagamento e conciliação.',
            icon: CheckCircle2
          }
        ],
        quickActions: [
          'Registrar nova venda',
          'Aplicar desconto promocional',
          'Emitir comprovante para o cliente'
        ],
        bestPractices: [
          'Validar estoque antes de finalizar a venda',
          'Cadastrar motivo para descontos concedidos',
          'Revisar vendas em aberto diariamente'
        ]
      },
      {
        id: 'relatorio-financeiro',
        label: 'Relatório financeiro',
        description:
          'Acompanhe receitas, custos e lucratividade de forma consolidada e visual.',
        highlights: [
          {
            title: 'Demonstrativo de receitas',
            description:
              'Visualize faturamento por período, unidade e canal.',
            icon: BarChart3
          },
          {
            title: 'Fluxo de caixa projetado',
            description:
              'Antecipe entradas e saídas com base em parcelas e contratos.',
            icon: CalendarClock
          },
          {
            title: 'Margem e lucratividade',
            description:
              'Identifique serviços e produtos com melhor resultado.',
            icon: TrendingUp
          }
        ],
        quickActions: [
          'Gerar relatório financeiro mensal',
          'Exportar para contabilidade',
          'Monitorar inadimplências'
        ],
        bestPractices: [
          'Conferir conciliações bancárias semanalmente',
          'Cruzar dados com relatório de estoque',
          'Acompanhar indicadores em reuniões de gestão'
        ]
      }
    ]
  },
  {
    id: 'relatorios-gerenciais',
    label: 'Relatórios Gerenciais',
    description:
      'Dashboards estratégicos para decisões rápidas e embasadas.',
    icon: BarChart3,
    submodules: [
      {
        id: 'relatorio-desempenho',
        label: 'Relatório de desempenho',
        description:
          'Avalie metas, produtividade e satisfação dos clientes em um só lugar.',
        highlights: [
          {
            title: 'Visão 360º do negócio',
            description:
              'Indicadores combinam agenda, vendas, feedbacks e estoques.',
            icon: Activity
          },
          {
            title: 'Comparativo com metas',
            description:
              'Acompanhe evolução versus objetivos estratégicos definidos.',
            icon: Target
          },
          {
            title: 'Segmentação avançada',
            description:
              'Filtre por equipe, serviço, período e canal de venda.',
            icon: Filter
          }
        ],
        quickActions: [
          'Gerar relatório de desempenho semanal',
          'Salvar visão personalizada',
          'Compartilhar com diretoria'
        ],
        bestPractices: [
          'Definir metas claras para cada indicador',
          'Rever resultados com a equipe periodicamente',
          'Correlacionar desempenho com campanhas ativas'
        ]
      },
      {
        id: 'dashboard-indicadores',
        label: 'Dashboard de indicadores',
        description:
          'Painéis interativos com KPIs em tempo real e alertas visuais.',
        highlights: [
          {
            title: 'Widgets configuráveis',
            description:
              'Monte painéis com cards, gráficos e tabelas dinâmicas.',
            icon: LayoutDashboard
          },
          {
            title: 'Monitoramento em tempo real',
            description:
              'Atualização automática via integrações e eventos do sistema.',
            icon: Clock
          },
          {
            title: 'Alertas visuais',
            description:
              'KPIs críticos destacam-se com cores e thresholds customizados.',
            icon: BellRing
          }
        ],
        quickActions: [
          'Personalizar painel principal',
          'Criar alerta de indicador',
          'Compartilhar dashboard com time'
        ],
        bestPractices: [
          'Criar dashboards por área (atendimento, estoque, financeiro)',
          'Manter indicadores prioritários visíveis',
          'Validar dados com as fontes oficiais'
        ]
      }
    ]
  },
  {
    id: 'portal-web-app',
    label: 'Portal Web e Aplicativo',
    description:
      'Experiência omnichannel para equipe PETSOFT e clientes finais.',
    icon: Globe,
    submodules: [
      {
        id: 'interface-administrativa-web',
        label: 'Interface administrativa (web)',
        description:
          'Portal web para a equipe administrar operações com segurança e eficiência.',
        highlights: [
          {
            title: 'Design responsivo',
            description:
              'Interface otimizada para desktop, tablet e diferentes resoluções.',
            icon: Monitor
          },
          {
            title: 'Perfis e permissões',
            description:
              'Controle granular de acesso por função, unidade e hierarquia.',
            icon: ShieldCheck
          },
          {
            title: 'Fluxos integrados',
            description:
              'Acesso rápido aos módulos de agenda, estoque e relatórios.',
            icon: LayoutDashboard
          }
        ],
        quickActions: [
          'Configurar papéis de usuário',
          'Personalizar atalhos do dashboard',
          'Publicar comunicados internos'
        ],
        bestPractices: [
          'Realizar testes de usabilidade com a equipe',
          'Revisar permissões a cada mudança de função',
          'Centralizar documentação na intranet'
        ]
      },
      {
        id: 'interface-cliente',
        label: 'Interface do cliente (agendamento, histórico)',
        description:
          'Experiência do cliente para agendar serviços, acessar histórico e receber notificações.',
        highlights: [
          {
            title: 'Autoatendimento completo',
            description:
              'Clientes agendam, confirmam e acompanham serviços pelo portal.',
            icon: Smartphone
          },
          {
            title: 'Histórico transparente',
            description:
              'Acesso a prontuários, recomendações e faturas anteriores.',
            icon: FileText
          },
          {
            title: 'Comunicação contínua',
            description:
              'Envio de lembretes, promoções e pesquisas de satisfação.',
            icon: BellRing
          }
        ],
        quickActions: [
          'Configurar branding do portal',
          'Publicar artigos educativos',
          'Ativar notificações push e e-mail'
        ],
        bestPractices: [
          'Manter conteúdo atualizado com novidades da clínica',
          'Monitorar feedbacks recebidos pelo portal',
          'Garantir conformidade com LGPD nas comunicações'
        ]
      },
      {
        id: 'integracao-app-mobile',
        label: 'Integração app mobile',
        description:
          'Sincronização entre portal web e aplicativo mobile com experiência consistente.',
        highlights: [
          {
            title: 'Sincronização em nuvem',
            description:
              'Dados compartilhados em tempo real entre dispositivos e plataformas.',
            icon: Cloud
          },
          {
            title: 'Experiência mobile-first',
            description:
              'Fluxos otimizados para agendamentos e pagamentos no aplicativo.',
            icon: Smartphone
          },
          {
            title: 'Monitoramento de uso',
            description:
              'Analytics apontam engajamento, retenção e funil de conversão.',
            icon: Activity
          }
        ],
        quickActions: [
          'Configurar chaves da API mobile',
          'Validar integrações em ambiente de teste',
          'Publicar versão nas lojas'
        ],
        bestPractices: [
          'Manter rotina de releases quinzenais',
          'Monitorar crashes e performance via analytics',
          'Padronizar componentes de UI entre web e app'
        ]
      }
    ]
  },
  {
    id: 'capacitacao-suporte',
    label: 'Capacitação e Suporte',
    description:
      'Capacite a equipe e ofereça suporte contínuo para manter a excelência operacional.',
    icon: LifeBuoy,
    submodules: [
      {
        id: 'treinamento-usuarios',
        label: 'Treinamento dos usuários',
        description:
          'Programas de onboarding, reciclagem e certificação por função e unidade.',
        highlights: [
          {
            title: 'Trilhas de conhecimento',
            description:
              'Cursos segmentados por função e nível de experiência.',
            icon: GraduationCap
          },
          {
            title: 'Conteúdo multimídia',
            description:
              'Videoaulas, checklists e simuladores interativos.',
            icon: PlayCircle
          },
          {
            title: 'Avaliações periódicas',
            description:
              'Testes garantem retenção e identificam gaps de aprendizado.',
            icon: ClipboardCheck
          }
        ],
        quickActions: [
          'Cadastrar novo treinamento',
          'Convidar equipe para reciclagem',
          'Emitir certificado digital'
        ],
        bestPractices: [
          'Criar cronograma semestral de treinamentos',
          'Aplicar pesquisas de satisfação pós-curso',
          'Registrar presença e desempenho de cada colaborador'
        ]
      },
      {
        id: 'manual-documentacao',
        label: 'Manual/documentação',
        description:
          'Biblioteca viva com procedimentos, políticas e guias sempre atualizados.',
        highlights: [
          {
            title: 'Versionamento controlado',
            description:
              'Histórico de revisões e responsáveis por cada atualização.',
            icon: FileText
          },
          {
            title: 'Pesquisa inteligente',
            description:
              'Filtro por palavra-chave, módulo e etiqueta temática.',
            icon: Search
          },
          {
            title: 'Distribuição omnichannel',
            description:
              'Acesso via web, mobile e QR Codes em áreas operacionais.',
            icon: Globe
          }
        ],
        quickActions: [
          'Criar novo procedimento',
          'Atualizar documento existente',
          'Destacar conteúdo importante'
        ],
        bestPractices: [
          'Definir responsáveis por cada capítulo',
          'Realizar auditoria trimestral dos conteúdos',
          'Comunicar atualizações relevantes à equipe'
        ]
      },
      {
        id: 'suporte-usuario',
        label: 'Suporte ao usuário',
        description:
          'Atendimento contínuo para dúvidas, incidentes e sugestões de melhoria.',
        highlights: [
          {
            title: 'Central de tickets',
            description:
              'Classificação automática por prioridade e área responsável.',
            icon: LifeBuoy
          },
          {
            title: 'Base de conhecimento',
            description:
              'Sugestões automáticas reduzem a abertura de chamados.',
            icon: BookOpen
          },
          {
            title: 'SLA monitorado',
            description:
              'Indicadores acompanham tempo de resposta e resolução.',
            icon: Activity
          }
        ],
        quickActions: [
          'Abrir novo ticket',
          'Consultar chamados ativos',
          'Avaliar atendimento recebido'
        ],
        bestPractices: [
          'Definir SLA por tipo de demanda',
          'Manter comunicação clara com o usuário',
          'Registrar lições aprendidas em cada resolução'
        ]
      }
    ]
  },
  {
    id: 'infraestrutura',
    label: 'Infraestrutura',
    description:
      'Base tecnológica segura, escalável e monitorada 24/7.',
    icon: Server,
    submodules: [
      {
        id: 'ambiente-desenvolvimento-testes',
        label: 'Ambiente de desenvolvimento/testes',
        description:
          'Estruture ambientes de desenvolvimento, homologação e testes automatizados.',
        highlights: [
          {
            title: 'Pipelines automatizados',
            description:
              'Integração contínua com testes e validações antes do deploy.',
            icon: GitBranch
          },
          {
            title: 'Ambientes isolados',
            description:
              'Separação entre desenvolvimento, homologação e produção.',
            icon: Layers
          },
          {
            title: 'Qualidade garantida',
            description:
              'Suites de testes e checklist de release integrados ao pipeline.',
            icon: ShieldCheck
          }
        ],
        quickActions: [
          'Configurar nova pipeline',
          'Executar bateria de testes',
          'Publicar release candidate'
        ],
        bestPractices: [
          'Revisar cobertura de testes periodicamente',
          'Documentar critérios de aprovação por ambiente',
          'Monitorar métricas de falhas e retrabalhos'
        ]
      },
      {
        id: 'hospedagem-nuvem-servidor',
        label: 'Hospedagem em nuvem/servidor',
        description:
          'Infraestrutura escalável com alta disponibilidade, segurança e observabilidade.',
        highlights: [
          {
            title: 'Arquitetura resiliente',
            description:
              'Serviços distribuídos com balanceamento, redundância e failover.',
            icon: Server
          },
          {
            title: 'Segurança contínua',
            description:
              'Backups automáticos, criptografia e monitoramento ativo.',
            icon: ShieldCheck
          },
          {
            title: 'Observabilidade completa',
            description:
              'Dashboards de logs, métricas e alertas 24/7.',
            icon: Activity
          }
        ],
        quickActions: [
          'Provisionar novo ambiente',
          'Configurar política de backup',
          'Analisar métricas de performance'
        ],
        bestPractices: [
          'Realizar testes de contingência semestrais',
          'Revisar custos de nuvem periodicamente',
          'Atualizar patches de segurança assim que liberados'
        ]
      }
    ]
  }
];
