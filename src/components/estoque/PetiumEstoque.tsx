import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Package,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  ArrowUpDown,
  Filter,
  Download,
  Upload
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Alert, AlertDescription } from '../ui/alert';

interface Product {
  id: number;
  name: string;
  code: string;
  category: string;
  supplier: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  unitPrice: number;
  salePrice: number;
  unit: string;
  lastEntry: string;
  status: 'normal' | 'low' | 'out' | 'excess';
  description?: string;
}

interface StockMovement {
  id: number;
  productId: number;
  type: 'entrada' | 'saida' | 'ajuste';
  quantity: number;
  reason: string;
  date: string;
  user: string;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Shampoo Premium Cães',
    code: 'SH001',
    category: 'higiene',
    supplier: 'PetCare Ltda',
    currentStock: 15,
    minStock: 10,
    maxStock: 50,
    unitPrice: 25.50,
    salePrice: 45.00,
    unit: 'un',
    lastEntry: '2024-05-15',
    status: 'normal',
    description: 'Shampoo premium para cães com pelagem sensível'
  },
  {
    id: 2,
    name: 'Ração Premium Adulto',
    code: 'RC001',
    category: 'alimentacao',
    supplier: 'Nutrição Animal S.A.',
    currentStock: 5,
    minStock: 10,
    maxStock: 30,
    unitPrice: 85.00,
    salePrice: 120.00,
    unit: 'kg',
    lastEntry: '2024-05-10',
    status: 'low',
    description: 'Ração super premium para cães adultos'
  },
  {
    id: 3,
    name: 'Condicionador Hidratante',
    code: 'CD001',
    category: 'higiene',
    supplier: 'PetCare Ltda',
    currentStock: 0,
    minStock: 5,
    maxStock: 25,
    unitPrice: 18.00,
    salePrice: 32.00,
    unit: 'un',
    lastEntry: '2024-04-28',
    status: 'out',
    description: 'Condicionador para hidratação profunda'
  },
  {
    id: 4,
    name: 'Cortador de Unhas Profissional',
    code: 'AC001',
    category: 'acessorios',
    supplier: 'Ferramentas Pet',
    currentStock: 8,
    minStock: 3,
    maxStock: 15,
    unitPrice: 45.00,
    salePrice: 75.00,
    unit: 'un',
    lastEntry: '2024-05-12',
    status: 'normal'
  },
  {
    id: 5,
    name: 'Brinquedo Corda',
    category: 'brinquedos',
    code: 'BR001',
    supplier: 'Diversão Pet',
    currentStock: 25,
    minStock: 5,
    maxStock: 20,
    unitPrice: 8.50,
    salePrice: 15.00,
    unit: 'un',
    lastEntry: '2024-05-18',
    status: 'excess'
  }
];

const categories = [
  { value: 'higiene', label: 'Higiene e Beleza' },
  { value: 'alimentacao', label: 'Alimentação' },
  { value: 'medicamentos', label: 'Medicamentos' },
  { value: 'acessorios', label: 'Acessórios' },
  { value: 'brinquedos', label: 'Brinquedos' },
  { value: 'camas', label: 'Camas e Conforto' }
];

const suppliers = [
  'PetCare Ltda',
  'Nutrição Animal S.A.',
  'Ferramentas Pet',
  'Diversão Pet',
  'MedVet Distribuidora',
  'Conforto Animal'
];

export function PetiumEstoque() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('todos');
  const [statusFilter, setStatusFilter] = useState('todos');
  const [showNewProduct, setShowNewProduct] = useState(false);
  const [showMovement, setShowMovement] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [newProduct, setNewProduct] = useState({
    name: '',
    code: '',
    category: '',
    supplier: '',
    currentStock: 0,
    minStock: 0,
    maxStock: 0,
    unitPrice: 0,
    salePrice: 0,
    unit: 'un',
    description: ''
  });

  const [newMovement, setNewMovement] = useState({
    type: 'entrada' as 'entrada' | 'saida' | 'ajuste',
    quantity: 0,
    reason: ''
  });

  const filteredProducts = products.filter(product => {
    const matchesSearch = searchTerm === '' || 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'todos' || product.category === categoryFilter;
    const matchesStatus = statusFilter === 'todos' || product.status === statusFilter;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return 'bg-green-100 text-green-800';
      case 'low': return 'bg-yellow-100 text-yellow-800';
      case 'out': return 'bg-red-100 text-red-800';
      case 'excess': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'normal': return 'Normal';
      case 'low': return 'Estoque Baixo';
      case 'out': return 'Sem Estoque';
      case 'excess': return 'Excesso';
      default: return status;
    }
  };

  const getCategoryLabel = (category: string) => {
    const cat = categories.find(c => c.value === category);
    return cat ? cat.label : category;
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const lowStockProducts = products.filter(p => p.status === 'low' || p.status === 'out');
  const totalValue = products.reduce((sum, p) => sum + (p.currentStock * p.unitPrice), 0);

  const handleSaveProduct = () => {
    console.log('Salvando produto:', newProduct);
    setShowNewProduct(false);
    setNewProduct({
      name: '',
      code: '',
      category: '',
      supplier: '',
      currentStock: 0,
      minStock: 0,
      maxStock: 0,
      unitPrice: 0,
      salePrice: 0,
      unit: 'un',
      description: ''
    });
  };

  const handleSaveMovement = () => {
    console.log('Salvando movimentação:', { product: selectedProduct, movement: newMovement });
    setShowMovement(false);
    setSelectedProduct(null);
    setNewMovement({
      type: 'entrada',
      quantity: 0,
      reason: ''
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Estoque</h1>
          <p className="text-muted-foreground">Controle de produtos e movimentações</p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
          <Button variant="outline" size="sm">
            <Upload className="h-4 w-4 mr-2" />
            Importar
          </Button>
          <Dialog open={showNewProduct} onOpenChange={setShowNewProduct}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Novo Produto
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Novo Produto</DialogTitle>
                <DialogDescription>Cadastrar um novo produto no estoque</DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4 max-h-[500px] overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="productName">Nome do produto</Label>
                    <Input
                      id="productName"
                      placeholder="Nome do produto"
                      value={newProduct.name}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="productCode">Código</Label>
                    <Input
                      id="productCode"
                      placeholder="EX001"
                      value={newProduct.code}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, code: e.target.value }))}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="productCategory">Categoria</Label>
                  <Select value={newProduct.category} onValueChange={(value) => setNewProduct(prev => ({ ...prev, category: value }))}>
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
                
                <div className="space-y-2">
                  <Label htmlFor="productSupplier">Fornecedor</Label>
                  <Select value={newProduct.supplier} onValueChange={(value) => setNewProduct(prev => ({ ...prev, supplier: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o fornecedor" />
                    </SelectTrigger>
                    <SelectContent>
                      {suppliers.map(supplier => (
                        <SelectItem key={supplier} value={supplier}>
                          {supplier}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentStock">Estoque Atual</Label>
                    <Input
                      id="currentStock"
                      type="number"
                      value={newProduct.currentStock}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, currentStock: Number(e.target.value) }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="minStock">Estoque Mínimo</Label>
                    <Input
                      id="minStock"
                      type="number"
                      value={newProduct.minStock}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, minStock: Number(e.target.value) }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maxStock">Estoque Máximo</Label>
                    <Input
                      id="maxStock"
                      type="number"
                      value={newProduct.maxStock}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, maxStock: Number(e.target.value) }))}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="unitPrice">Preço Custo</Label>
                    <Input
                      id="unitPrice"
                      type="number"
                      step="0.01"
                      value={newProduct.unitPrice}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, unitPrice: Number(e.target.value) }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="salePrice">Preço Venda</Label>
                    <Input
                      id="salePrice"
                      type="number"
                      step="0.01"
                      value={newProduct.salePrice}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, salePrice: Number(e.target.value) }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="unit">Unidade</Label>
                    <Select value={newProduct.unit} onValueChange={(value) => setNewProduct(prev => ({ ...prev, unit: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="un">Unidade</SelectItem>
                        <SelectItem value="kg">Quilograma</SelectItem>
                        <SelectItem value="g">Grama</SelectItem>
                        <SelectItem value="ml">Mililitro</SelectItem>
                        <SelectItem value="l">Litro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="productDescription">Descrição</Label>
                  <Textarea
                    id="productDescription"
                    placeholder="Descrição do produto..."
                    value={newProduct.description}
                    onChange={(e) => setNewProduct(prev => ({ ...prev, description: e.target.value }))}
                  />
                </div>
                
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setShowNewProduct(false)} className="flex-1">
                    Cancelar
                  </Button>
                  <Button onClick={handleSaveProduct} className="flex-1">
                    Salvar
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Alertas */}
      {lowStockProducts.length > 0 && (
        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            <strong>{lowStockProducts.length} produtos</strong> com estoque baixo ou zerado requerem atenção.
          </AlertDescription>
        </Alert>
      )}

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total de Produtos</p>
                <p className="text-2xl font-bold">{products.length}</p>
              </div>
              <Package className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Estoque Baixo</p>
                <p className="text-2xl font-bold text-yellow-600">{products.filter(p => p.status === 'low').length}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Sem Estoque</p>
                <p className="text-2xl font-bold text-red-600">{products.filter(p => p.status === 'out').length}</p>
              </div>
              <Package className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Valor do Estoque</p>
                <p className="text-2xl font-bold">{formatCurrency(totalValue)}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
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
                placeholder="Buscar produtos..."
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
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos Status</SelectItem>
                <SelectItem value="normal">Normal</SelectItem>
                <SelectItem value="low">Estoque Baixo</SelectItem>
                <SelectItem value="out">Sem Estoque</SelectItem>
                <SelectItem value="excess">Excesso</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Tabela de Produtos */}
      <Card>
        <CardHeader>
          <CardTitle>Produtos</CardTitle>
          <CardDescription>{filteredProducts.length} produtos encontrados</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produto</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Estoque</TableHead>
                <TableHead>Preços</TableHead>
                <TableHead>Fornecedor</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-muted-foreground">{product.code}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{getCategoryLabel(product.category)}</Badge>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{product.currentStock} {product.unit}</p>
                      <p className="text-xs text-muted-foreground">
                        Min: {product.minStock} | Max: {product.maxStock}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm">Custo: {formatCurrency(product.unitPrice)}</p>
                      <p className="text-sm">Venda: {formatCurrency(product.salePrice)}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{product.supplier}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(product.status)}>
                      {getStatusLabel(product.status)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                          setSelectedProduct(product);
                          setShowMovement(true);
                        }}
                      >
                        <ArrowUpDown className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Dialog de Movimentação */}
      <Dialog open={showMovement} onOpenChange={setShowMovement}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Movimentação de Estoque</DialogTitle>
            <DialogDescription>
              {selectedProduct && `Registrar movimentação para: ${selectedProduct.name}`}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Tipo de movimentação</Label>
              <Select 
                value={newMovement.type} 
                onValueChange={(value: 'entrada' | 'saida' | 'ajuste') => 
                  setNewMovement(prev => ({ ...prev, type: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="entrada">Entrada</SelectItem>
                  <SelectItem value="saida">Saída</SelectItem>
                  <SelectItem value="ajuste">Ajuste</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Quantidade</Label>
              <Input
                type="number"
                value={newMovement.quantity}
                onChange={(e) => setNewMovement(prev => ({ ...prev, quantity: Number(e.target.value) }))}
              />
            </div>
            
            <div className="space-y-2">
              <Label>Motivo</Label>
              <Textarea
                placeholder="Descreva o motivo da movimentação..."
                value={newMovement.reason}
                onChange={(e) => setNewMovement(prev => ({ ...prev, reason: e.target.value }))}
              />
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setShowMovement(false)} className="flex-1">
                Cancelar
              </Button>
              <Button onClick={handleSaveMovement} className="flex-1">
                Registrar
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}