import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  User,
  Shield,
  Mail,
  Phone,
  Calendar,
  Eye,
  Lock,
  UserCheck
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Checkbox } from '../ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';

interface Usuario {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: 'proprietario' | 'gerente' | 'atendente' | 'tosador' | 'veterinario';
  status: 'ativo' | 'inativo';
  lastAccess: string;
  createdAt: string;
  permissions: string[];
  avatar?: string;
}

const usuarios: Usuario[] = [
  {
    id: 1,
    name: 'Carlos Silva',
    email: 'carlos@petcare.com',
    phone: '(11) 99999-0001',
    role: 'proprietario',
    status: 'ativo',
    lastAccess: '2024-05-20T10:30:00',
    createdAt: '2023-01-15',
    permissions: ['all']
  },
  {
    id: 2,
    name: 'Ana Tosadora',
    email: 'ana.tosadora@petcare.com',
    phone: '(11) 99999-0002',
    role: 'tosador',
    status: 'ativo',
    lastAccess: '2024-05-20T09:15:00',
    createdAt: '2023-03-20',
    permissions: ['agenda', 'pets', 'servicos']
  },
  {
    id: 3,
    name: 'Dr. Pedro Veterinário',
    email: 'pedro.vet@petcare.com',
    phone: '(11) 99999-0003',
    role: 'veterinario',
    status: 'ativo',
    lastAccess: '2024-05-19T16:45:00',
    createdAt: '2023-02-10',
    permissions: ['agenda', 'pets', 'clientes', 'veterinaria']
  },
  {
    id: 4,
    name: 'Maria Atendente',
    email: 'maria.atendente@petcare.com',
    phone: '(11) 99999-0004',
    role: 'atendente',
    status: 'ativo',
    lastAccess: '2024-05-20T08:00:00',
    createdAt: '2023-06-15',
    permissions: ['agenda', 'clientes', 'financeiro']
  },
  {
    id: 5,
    name: 'João Gerente',
    email: 'joao.gerente@petcare.com',
    phone: '(11) 99999-0005',
    role: 'gerente',
    status: 'ativo',
    lastAccess: '2024-05-20T07:30:00',
    createdAt: '2023-04-05',
    permissions: ['agenda', 'clientes', 'pets', 'financeiro', 'relatorios', 'usuarios']
  },
  {
    id: 6,
    name: 'Sofia Ex-funcionária',
    email: 'sofia@email.com',
    phone: '(11) 99999-0006',
    role: 'atendente',
    status: 'inativo',
    lastAccess: '2024-04-15T18:00:00',
    createdAt: '2023-08-10',
    permissions: []
  }
];

const roles = [
  { value: 'proprietario', label: 'Proprietário', color: 'bg-purple-100 text-purple-800' },
  { value: 'gerente', label: 'Gerente', color: 'bg-blue-100 text-blue-800' },
  { value: 'atendente', label: 'Atendente', color: 'bg-green-100 text-green-800' },
  { value: 'tosador', label: 'Tosador', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'veterinario', label: 'Veterinário', color: 'bg-red-100 text-red-800' }
];

const permissions = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'agenda', label: 'Agenda' },
  { id: 'clientes', label: 'Clientes' },
  { id: 'pets', label: 'Pets' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'estoque', label: 'Estoque' },
  { id: 'financeiro', label: 'Financeiro' },
  { id: 'relatorios', label: 'Relatórios' },
  { id: 'comunicacao', label: 'Comunicação' },
  { id: 'usuarios', label: 'Usuários' },
  { id: 'configuracoes', label: 'Configurações' },
  { id: 'veterinaria', label: 'Área Veterinária' }
];

export function PetiumUsuarios() {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('todos');
  const [statusFilter, setStatusFilter] = useState('todos');
  const [showNewUser, setShowNewUser] = useState(false);
  const [showPermissions, setShowPermissions] = useState(false);
  const [selectedUser, setSelectedUser] = useState<Usuario | null>(null);

  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    phone: '',
    role: '' as any,
    permissions: [] as string[]
  });

  const filteredUsers = usuarios.filter(user => {
    const matchesSearch = searchTerm === '' || 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'todos' || user.role === roleFilter;
    const matchesStatus = statusFilter === 'todos' || user.status === statusFilter;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const getRoleInfo = (role: string) => {
    return roles.find(r => r.value === role) || { label: role, color: 'bg-gray-100 text-gray-800' };
  };

  const formatLastAccess = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      return 'Agora mesmo';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h atrás`;
    } else {
      return date.toLocaleDateString('pt-BR');
    }
  };

  const handleSaveUser = () => {
    console.log('Salvando usuário:', newUser);
    setShowNewUser(false);
    setNewUser({
      name: '',
      email: '',
      phone: '',
      role: '',
      permissions: []
    });
  };

  const handlePermissionChange = (permissionId: string, checked: boolean) => {
    if (checked) {
      setNewUser(prev => ({ 
        ...prev, 
        permissions: [...prev.permissions, permissionId] 
      }));
    } else {
      setNewUser(prev => ({ 
        ...prev, 
        permissions: prev.permissions.filter(p => p !== permissionId) 
      }));
    }
  };

  const getDefaultPermissions = (role: string): string[] => {
    switch (role) {
      case 'proprietario':
        return ['all'];
      case 'gerente':
        return ['dashboard', 'agenda', 'clientes', 'pets', 'financeiro', 'relatorios', 'usuarios'];
      case 'atendente':
        return ['dashboard', 'agenda', 'clientes', 'financeiro'];
      case 'tosador':
        return ['dashboard', 'agenda', 'pets', 'servicos'];
      case 'veterinario':
        return ['dashboard', 'agenda', 'pets', 'clientes', 'veterinaria'];
      default:
        return ['dashboard'];
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Usuários</h1>
          <p className="text-muted-foreground">Gerencie os usuários e permissões do sistema</p>
        </div>
        
        <Dialog open={showNewUser} onOpenChange={setShowNewUser}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Novo Usuário
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Novo Usuário</DialogTitle>
              <DialogDescription>Cadastrar um novo usuário no sistema</DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 max-h-[500px] overflow-y-auto">
              <div className="space-y-2">
                <Label htmlFor="userName">Nome completo</Label>
                <Input
                  id="userName"
                  placeholder="Nome do usuário"
                  value={newUser.name}
                  onChange={(e) => setNewUser(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="userEmail">E-mail</Label>
                <Input
                  id="userEmail"
                  type="email"
                  placeholder="email@exemplo.com"
                  value={newUser.email}
                  onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="userPhone">Telefone</Label>
                <Input
                  id="userPhone"
                  placeholder="(11) 99999-9999"
                  value={newUser.phone}
                  onChange={(e) => setNewUser(prev => ({ ...prev, phone: e.target.value }))}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="userRole">Cargo/Função</Label>
                <Select 
                  value={newUser.role} 
                  onValueChange={(value) => {
                    setNewUser(prev => ({ 
                      ...prev, 
                      role: value,
                      permissions: getDefaultPermissions(value)
                    }));
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o cargo" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map(role => (
                      <SelectItem key={role.value} value={role.value}>
                        {role.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              {newUser.role && newUser.role !== 'proprietario' && (
                <div className="space-y-3">
                  <Label>Permissões</Label>
                  <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto">
                    {permissions.map(permission => (
                      <div key={permission.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={permission.id}
                          checked={newUser.permissions.includes(permission.id)}
                          onCheckedChange={(checked) => handlePermissionChange(permission.id, checked as boolean)}
                        />
                        <Label htmlFor={permission.id} className="text-sm">
                          {permission.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setShowNewUser(false)} className="flex-1">
                  Cancelar
                </Button>
                <Button onClick={handleSaveUser} className="flex-1">
                  Salvar
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total de Usuários</p>
                <p className="text-2xl font-bold">{usuarios.length}</p>
              </div>
              <User className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Usuários Ativos</p>
                <p className="text-2xl font-bold">{usuarios.filter(u => u.status === 'ativo').length}</p>
              </div>
              <UserCheck className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Online Hoje</p>
                <p className="text-2xl font-bold">
                  {usuarios.filter(u => {
                    const lastAccess = new Date(u.lastAccess);
                    const today = new Date();
                    return lastAccess.toDateString() === today.toDateString();
                  }).length}
                </p>
              </div>
              <Shield className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Funcionários</p>
                <p className="text-2xl font-bold">{usuarios.filter(u => u.role !== 'proprietario').length}</p>
              </div>
              <User className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filtros e Busca */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Buscar por nome ou e-mail..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos Cargos</SelectItem>
                {roles.map(role => (
                  <SelectItem key={role.value} value={role.value}>
                    {role.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[120px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos</SelectItem>
                <SelectItem value="ativo">Ativos</SelectItem>
                <SelectItem value="inativo">Inativos</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Tabela de Usuários */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de Usuários</CardTitle>
          <CardDescription>{filteredUsers.length} usuários encontrados</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Usuário</TableHead>
                <TableHead>Contato</TableHead>
                <TableHead>Cargo</TableHead>
                <TableHead>Último Acesso</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
                        {user.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                      </div>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-sm">
                        <Mail className="h-3 w-3" />
                        <span>{user.email}</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Phone className="h-3 w-3" />
                        <span>{user.phone}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getRoleInfo(user.role).color}>
                      {getRoleInfo(user.role).label}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm">{formatLastAccess(user.lastAccess)}</p>
                      <p className="text-xs text-muted-foreground">
                        Desde {new Date(user.createdAt).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={user.status === 'ativo' ? 'default' : 'secondary'}>
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Lock className="h-4 w-4" />
                      </Button>
                      {user.role !== 'proprietario' && (
                        <Button variant="ghost" size="sm" className="text-red-600">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Resumo por Cargo */}
      <Card>
        <CardHeader>
          <CardTitle>Distribuição por Cargo</CardTitle>
          <CardDescription>Resumo dos usuários por função</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {roles.map(role => {
              const count = usuarios.filter(u => u.role === role.value && u.status === 'ativo').length;
              return (
                <div key={role.value} className="text-center p-4 border rounded-lg">
                  <p className="text-2xl font-bold">{count}</p>
                  <p className="text-sm text-muted-foreground">{role.label}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}