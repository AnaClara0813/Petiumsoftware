import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Clock,
  DollarSign,
  Package,
  Star,
  Filter
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Switch } from '../ui/switch';

interface Service {
  id: number;
  name: string;
  description: string;
  category: string;
  price: number;
  duration: number; // em minutos
  active: boolean;
  popularity: number; // 1-5 estrelas
  materials?: string[];
  notes?: string;
}

const services: Service[] = [
  {
    id: 1,
    name: 'Banho Simples',
    description: 'Banho básico com shampoo neutro e secagem',
    category: 'banho',
    price: 35,
    duration: 45,
    active: true,
    popularity: 4,
    materials: ['Shampoo neutro', 'Condicionador', 'Toalhas']
  },
  {
    id: 2,
    name: 'Banho Premium',
    description: 'Banho com produtos premium, hidratação e secagem modeladora',
    category: 'banho',
    price: 55,
    duration: 60,
    active: true,
    popularity: 5,
    materials: ['Shampoo premium', 'Condicionador hidratante', 'Máscara', 'Toalhas macias']
  },
  {
    id: 3,
    name: 'Tosa Higiênica',
    description: 'Tosa apenas das regiões íntimas e patas',
    category: 'tosa',
    price: 25,
    duration: 30,
    active: true,
    popularity: 4,
    materials: ['Máquina de tosa', 'Tesouras']
  },
  {
    id: 4,
    name: 'Tosa Bebê',
    description: 'Tosa que deixa o pelo curtinho e uniforme',
    category: 'tosa',
    price: 45,
    duration: 60,
    active: true,
    popularity: 5,
    materials: ['Máquina de tosa', 'Tesouras', 'Escova']
  },
  {
    id: 5,
    name: 'Banho e Tosa Completa',
    description: 'Serviço completo: banho, tosa, corte de unhas e limpeza de ouvidos',
    category: 'completo',
    price: 80,
    duration: 120,
    active: true,
    popularity: 5,
    materials: ['Todos os itens de banho e tosa', 'Cortador de unhas', 'Hastes flexíveis']
  },
  {
    id: 6,
    name: 'Corte de Unhas',
    description: 'Corte e lixamento das unhas',
    category: 'estetica',
    price: 15,
    duration: 15,
    active: true,
    popularity: 3,
    materials: ['Cortador de unhas', 'Lima']
  },
  {
    id: 7,
    name: 'Limpeza de Ouvidos',
    description: 'Limpeza e higienização dos ouvidos',
    category: 'estetica',
    price: 20,
    duration: 20,
    active: true,
    popularity: 3,
    materials: ['Solução auricular', 'Hastes flexíveis', 'Gaze']
  },
  {
    id: 8,
    name: 'Consulta Veterinária',
    description: 'Consulta clínica com veterinário',
    category: 'veterinaria',
    price: 120,
    duration: 45,
    active: true,
    popularity: 4,
    notes: 'Inclui exame físico completo e orientações'
  },
  {
    id: 9,
    name: 'Vacinação',
    description: 'Aplicação de vacinas preventivas',
    category: 'veterinaria',
    price: 80,
    duration: 30,
    active: true,
    popularity: 4,
    notes: 'Preço pode variar conforme o tipo de vacina'
  },
  {
    id: 10,
    name: 'Spa Relaxante',
    description: 'Tratamento relaxante com aromaterapia e massagem',
    category: 'spa',
    price: 150,
    duration: 90,
    active: false,
    popularity: 5,
    materials: ['Óleos essenciais', 'Produtos de spa', 'Toalhas especiais']
  }
];

const categories = [
  { value: 'banho', label: 'Banho' },
  { value: 'tosa', label: 'Tosa' },
  { value: 'completo', label: 'Banho e Tosa' },
  { value: 'estetica', label: 'Estética' },
  { value: 'veterinaria', label: 'Veterinária' },
  { value: 'spa', label: 'Spa & Relaxamento' }
];

export function PetiumServicos() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('todos');
  const [statusFilter, setStatusFilter] = useState('todos');
  const [showNewService, setShowNewService] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  const [newService, setNewService] = useState({
    name: '',
    description: '',
    category: '',
    price: 0,
    duration: 30,
    active: true,
    materials: '',
    notes: ''
  });

  const filteredServices = services.filter(service => {
    const matchesSearch = searchTerm === '' || 
      service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'todos' || service.category === categoryFilter;
    const matchesStatus = statusFilter === 'todos' || 
      (statusFilter === 'ativo' && service.active) ||
      (statusFilter === 'inativo' && !service.active);
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleSaveService = () => {
    console.log('Salvando serviço:', newService);
    setShowNewService(false);
    setNewService({
      name: '',
      description: '',
      category: '',
      price: 0,
      duration: 30,
      active: true,
      materials: '',
      notes: ''
    });
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h${mins > 0 ? ` ${mins}min` : ''}`;
    }
    return `${mins}min`;
  };

  const getCategoryLabel = (category: string) => {
    const cat = categories.find(c => c.value === category);
    return cat ? cat.label : category;
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'banho': return 'bg-blue-100 text-blue-800';
      case 'tosa': return 'bg-green-100 text-green-800';
      case 'completo': return 'bg-purple-100 text-purple-800';
      case 'estetica': return 'bg-pink-100 text-pink-800';
      case 'veterinaria': return 'bg-red-100 text-red-800';
      case 'spa': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Serviços</h1>
          <p className="text-muted-foreground">Gerencie o catálogo de serviços do seu petshop</p>
        </div>
        
        <Dialog open={showNewService} onOpenChange={setShowNewService}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Novo Serviço
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Novo Serviço</DialogTitle>
              <DialogDescription>Cadastrar um novo serviço no catálogo</DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 max-h-[500px] overflow-y-auto">
              <div className="space-y-2">
                <Label htmlFor="serviceName">Nome do serviço</Label>
                <Input
                  id="serviceName"
                  placeholder="Ex: Banho e Tosa Completa"
                  value={newService.name}
                  onChange={(e) => setNewService(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="serviceDescription">Descrição</Label>
                <Textarea
                  id="serviceDescription"
                  placeholder="Descrição detalhada do serviço..."
                  value={newService.description}
                  onChange={(e) => setNewService(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="serviceCategory">Categoria</Label>
                <Select value={newService.category} onValueChange={(value) => setNewService(prev => ({ ...prev, category: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="servicePrice">Preço (R$)</Label>
                  <Input
                    id="servicePrice"
                    type="number"
                    placeholder="0,00"
                    value={newService.price}
                    onChange={(e) => setNewService(prev => ({ ...prev, price: Number(e.target.value) }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="serviceDuration">Duração (min)</Label>
                  <Input
                    id="serviceDuration"
                    type="number"
                    placeholder="30"
                    value={newService.duration}
                    onChange={(e) => setNewService(prev => ({ ...prev, duration: Number(e.target.value) }))}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="serviceMaterials">Materiais necessários</Label>
                <Textarea
                  id="serviceMaterials"
                  placeholder="Lista de materiais, separados por vírgula..."
                  value={newService.materials}
                  onChange={(e) => setNewService(prev => ({ ...prev, materials: e.target.value }))}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="serviceNotes">Observações</Label>
                <Textarea
                  id="serviceNotes"
                  placeholder="Observações adicionais..."
                  value={newService.notes}
                  onChange={(e) => setNewService(prev => ({ ...prev, notes: e.target.value }))}
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <Switch
                  id="serviceActive"
                  checked={newService.active}
                  onCheckedChange={(checked) => setNewService(prev => ({ ...prev, active: checked }))}
                />
                <Label htmlFor="serviceActive">Serviço ativo</Label>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setShowNewService(false)} className="flex-1">
                  Cancelar
                </Button>
                <Button onClick={handleSaveService} className="flex-1">
                  Salvar
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filtros e Busca */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Buscar serviços..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[160px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todas Categorias</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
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

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total de Serviços</p>
                <p className="text-2xl font-bold">{services.length}</p>
              </div>
              <Package className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Serviços Ativos</p>
                <p className="text-2xl font-bold">{services.filter(s => s.active).length}</p>
              </div>
              <Package className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Preço Médio</p>
                <p className="text-2xl font-bold">
                  {formatCurrency(services.reduce((sum, s) => sum + s.price, 0) / services.length)}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Duração Média</p>
                <p className="text-2xl font-bold">
                  {formatDuration(Math.round(services.reduce((sum, s) => sum + s.duration, 0) / services.length))}
                </p>
              </div>
              <Clock className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Lista de Serviços */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredServices.map((service) => (
          <Card key={service.id} className={`hover:shadow-md transition-shadow ${!service.active ? 'opacity-60' : ''}`}>
            <CardContent className="p-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold">{service.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{service.description}</p>
                  </div>
                  {!service.active && (
                    <Badge variant="secondary">Inativo</Badge>
                  )}
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge className={getCategoryColor(service.category)}>
                    {getCategoryLabel(service.category)}
                  </Badge>
                  {renderStars(service.popularity)}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span className="font-bold text-lg">{formatCurrency(service.price)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{formatDuration(service.duration)}</span>
                    </div>
                  </div>
                </div>
                
                {service.materials && (
                  <div className="text-xs text-muted-foreground">
                    <strong>Materiais:</strong> {service.materials.join(', ')}
                  </div>
                )}
                
                {service.notes && (
                  <div className="text-xs text-muted-foreground bg-muted p-2 rounded">
                    {service.notes}
                  </div>
                )}
                
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Edit className="h-4 w-4 mr-1" />
                    Editar
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredServices.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-medium mb-2">Nenhum serviço encontrado</h3>
            <p className="text-muted-foreground mb-4">
              Não há serviços que correspondam aos filtros selecionados.
            </p>
            <Button onClick={() => setShowNewService(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Criar Primeiro Serviço
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}