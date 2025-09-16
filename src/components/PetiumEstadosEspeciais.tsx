import React from 'react';
import { 
  Home, 
  RefreshCw, 
  AlertTriangle, 
  CheckCircle, 
  Info,
  X,
  Search,
  ArrowLeft,
  Settings,
  HelpCircle
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Progress } from './ui/progress';
import { PetiumLogo } from './PetiumLogo';

interface StateComponentProps {
  onAction?: () => void;
  title?: string;
  message?: string;
  actionText?: string;
  progress?: number;
}

// 404 - Página Não Encontrada
export function Petium404({ onAction }: StateComponentProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="text-6xl mb-6">🐕</div>
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <h2 className="text-xl font-semibold mb-4">Página Não Encontrada</h2>
        <p className="text-muted-foreground mb-8">
          Ops! Parece que este pet fugiu. A página que você está procurando não foi encontrada.
        </p>
        
        <div className="space-y-4">
          <Button onClick={onAction} className="w-full">
            <Home className="h-4 w-4 mr-2" />
            Voltar ao Dashboard
          </Button>
          <Button variant="outline" className="w-full">
            <Search className="h-4 w-4 mr-2" />
            Buscar na Central de Ajuda
          </Button>
        </div>
      </div>
    </div>
  );
}

// Loading - Carregamento
export function PetiumLoading({ title = "Carregando...", message = "Aguarde um momento", progress }: StateComponentProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center max-w-md w-full">
        <PetiumLogo size="lg" className="mb-8" />
        
        <div className="animate-spin w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full mx-auto mb-6" />
        
        <h2 className="text-xl font-semibold mb-2">{title}</h2>
        <p className="text-muted-foreground mb-6">{message}</p>
        
        {progress !== undefined && (
          <div className="space-y-2">
            <Progress value={progress} className="w-full" />
            <p className="text-sm text-muted-foreground">{progress}% concluído</p>
          </div>
        )}
      </div>
    </div>
  );
}

// Erro Geral
export function PetiumErro({ 
  title = "Algo deu errado", 
  message = "Ocorreu um erro inesperado. Tente novamente.", 
  onAction,
  actionText = "Tentar Novamente"
}: StateComponentProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="h-8 w-8 text-red-600" />
        </div>
        
        <h2 className="text-xl font-semibold mb-4">{title}</h2>
        <p className="text-muted-foreground mb-8">{message}</p>
        
        <div className="space-y-4">
          <Button onClick={onAction} className="w-full">
            <RefreshCw className="h-4 w-4 mr-2" />
            {actionText}
          </Button>
          <Button variant="outline" className="w-full">
            <HelpCircle className="h-4 w-4 mr-2" />
            Contatar Suporte
          </Button>
        </div>
      </div>
    </div>
  );
}

// Estado Vazio (sem dados)
export function PetiumVazio({ 
  title = "Nenhum item encontrado", 
  message = "Parece que ainda não há dados para exibir.",
  onAction,
  actionText = "Adicionar Primeiro Item"
}: StateComponentProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-6">
        <Search className="h-8 w-8 text-muted-foreground" />
      </div>
      
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground mb-6 max-w-sm">{message}</p>
      
      {onAction && (
        <Button onClick={onAction}>
          <Plus className="h-4 w-4 mr-2" />
          {actionText}
        </Button>
      )}
    </div>
  );
}

// Sucesso
export function PetiumSucesso({ 
  title = "Sucesso!", 
  message = "Operação realizada com sucesso.",
  onAction,
  actionText = "Continuar"
}: StateComponentProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-8 w-8 text-green-600" />
        </div>
        
        <h2 className="text-xl font-semibold mb-4">{title}</h2>
        <p className="text-muted-foreground mb-8">{message}</p>
        
        <Button onClick={onAction} className="w-full">
          <CheckCircle className="h-4 w-4 mr-2" />
          {actionText}
        </Button>
      </div>
    </div>
  );
}

// Manutenção
export function PetiumManutencao() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <PetiumLogo size="lg" className="mb-8" />
        
        <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Settings className="h-8 w-8 text-yellow-600" />
        </div>
        
        <h2 className="text-xl font-semibold mb-4">Sistema em Manutenção</h2>
        <p className="text-muted-foreground mb-8">
          Estamos realizando melhorias no sistema. Voltaremos em breve!
        </p>
        
        <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>Previsão de retorno</AlertTitle>
          <AlertDescription>
            O sistema estará disponível novamente às 14:00.
          </AlertDescription>
        </Alert>
      </div>
    </div>
  );
}

// Confirmação de Ação
export function PetiumConfirmacao({ 
  title = "Confirmar Ação", 
  message = "Tem certeza que deseja realizar esta ação?",
  onAction,
  onCancel
}: StateComponentProps & { onCancel?: () => void }) {
  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-yellow-600" />
          {title}
        </CardTitle>
        <CardDescription>{message}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2">
          <Button variant="outline" onClick={onCancel} className="flex-1">
            <X className="h-4 w-4 mr-2" />
            Cancelar
          </Button>
          <Button onClick={onAction} className="flex-1">
            <CheckCircle className="h-4 w-4 mr-2" />
            Confirmar
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Erro de Conexão
export function PetiumErroConexao({ onAction }: StateComponentProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="h-8 w-8 text-red-600" />
        </div>
        
        <h2 className="text-xl font-semibold mb-4">Sem Conexão</h2>
        <p className="text-muted-foreground mb-8">
          Não foi possível conectar com o servidor. Verifique sua conexão com a internet.
        </p>
        
        <div className="space-y-4">
          <Button onClick={onAction} className="w-full">
            <RefreshCw className="h-4 w-4 mr-2" />
            Tentar Novamente
          </Button>
          <Button variant="outline" className="w-full">
            <Settings className="h-4 w-4 mr-2" />
            Configurações de Rede
          </Button>
        </div>
      </div>
    </div>
  );
}

// Hook para gerenciar estados
export function useEstadosEspeciais() {
  const [estado, setEstado] = React.useState<{
    tipo: 'loading' | 'erro' | 'vazio' | 'sucesso' | '404' | 'manutencao' | 'conexao' | null;
    dados?: any;
  }>({ tipo: null });

  const mostrarLoading = (dados?: any) => setEstado({ tipo: 'loading', dados });
  const mostrarErro = (dados?: any) => setEstado({ tipo: 'erro', dados });
  const mostrarVazio = (dados?: any) => setEstado({ tipo: 'vazio', dados });
  const mostrarSucesso = (dados?: any) => setEstado({ tipo: 'sucesso', dados });
  const mostrar404 = () => setEstado({ tipo: '404' });
  const mostrarManutencao = () => setEstado({ tipo: 'manutencao' });
  const mostrarErroConexao = () => setEstado({ tipo: 'conexao' });
  const limparEstado = () => setEstado({ tipo: null });

  return {
    estado: estado.tipo,
    dados: estado.dados,
    mostrarLoading,
    mostrarErro,
    mostrarVazio,
    mostrarSucesso,
    mostrar404,
    mostrarManutencao,
    mostrarErroConexao,
    limparEstado
  };
}

// Export do componente principal que renderiza baseado no tipo
export function PetiumEstadosEspeciais({ 
  tipo, 
  onAction,
  ...props 
}: { tipo: string } & StateComponentProps) {
  switch (tipo) {
    case 'loading':
      return <PetiumLoading onAction={onAction} {...props} />;
    case 'erro':
      return <PetiumErro onAction={onAction} {...props} />;
    case 'vazio':
      return <PetiumVazio onAction={onAction} {...props} />;
    case 'sucesso':
      return <PetiumSucesso onAction={onAction} {...props} />;
    case '404':
      return <Petium404 onAction={onAction} {...props} />;
    case 'manutencao':
      return <PetiumManutencao />;
    case 'conexao':
      return <PetiumErroConexao onAction={onAction} {...props} />;
    default:
      return null;
  }
}