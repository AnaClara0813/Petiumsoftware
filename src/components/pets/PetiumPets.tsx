import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye,
  Heart,
  Calendar,
  Camera,
  PawPrint,
  Cake,
  Stethoscope,
  Scissors
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

interface Pet {
  id: number;
  name: string;
  species: 'cao' | 'gato' | 'ave' | 'roedor' | 'reptil' | 'outro';
  breed: string;
  owner: string;
  ownerPhone: string;
  birthDate: string;
  gender: 'macho' | 'femea';
  size: 'pequeno' | 'medio' | 'grande';
  weight: number;
  color: string;
  microchip?: string;
  vaccines: string[];
  lastVisit: string;
  nextAppointment?: string;
  observations?: string;
  photo?: string;
  services: ServiceHistory[];
}

interface ServiceHistory {
  id: number;
  date: string;
  service: string;
  employee: string;
  price: number;
  notes?: string;
}

const pets: Pet[] = [
  {
    id: 1,
    name: 'Buddy',
    species: 'cao',
    breed: 'Golden Retriever',
    owner: 'Maria Silva',
    ownerPhone: '(11) 99999-1234',
    birthDate: '2020-03-15',
    gender: 'macho',
    size: 'grande',
    weight: 32.5,
    color: 'Dourado',
    microchip: 'BR123456789',
    vaccines: ['V8', 'V10', 'Antirrábica', 'Gripe Canina'],
    lastVisit: '2024-05-18',
    nextAppointment: '2024-05-25',
    observations: 'Pet muito dócil. Gosta de petiscos. Sensível a ruídos altos.',
    services: [
      { id: 1, date: '2024-05-18', service: 'Banho e Tosa', employee: 'Ana Tosadora', price: 80, notes: 'Comportamento excelente' },
      { id: 2, date: '2024-04-20', service: 'Consulta Veterinária', employee: 'Dr. Carlos', price: 120, notes: 'Check-up de rotina - Saúde ótima' },
      { id: 3, date: '2024-04-05', service: 'Vacinação V10', employee: 'Dr. Carlos', price: 80 }
    ]
  },
  {
    id: 2,
    name: 'Luna',
    species: 'gato',
    breed: 'Persa',
    owner: 'João Santos',
    ownerPhone: '(11) 99999-5678',
    birthDate: '2019-08-22',
    gender: 'femea',
    size: 'medio',
    weight: 4.2,
    color: 'Branco',
    vaccines: ['Tríplice Felina', 'Antirrábica', 'FeLV'],
    lastVisit: '2024-05-17',
    observations: 'Gata muito asseada. Precisa de escovação frequente devido ao pelo longo.',
    services: [
      { id: 4, date: '2024-05-17', service: 'Banho', employee: 'Maria Tosadora', price: 60, notes: 'Reagiu bem ao banho' },
      { id: 5, date: '2024-03-10', service: 'Tosa Higiênica', employee: 'Ana Tosadora', price: 40 }
    ]
  },
  {
    id: 3,
    name: 'Max',
    species: 'cao',
    breed: 'Labrador',
    owner: 'Ana Costa',
    ownerPhone: '(11) 99999-9012',
    birthDate: '2021-12-10',
    gender: 'macho',
    size: 'grande',
    weight: 28.0,
    color: 'Chocolate',
    vaccines: ['V8', 'Antirrábica'],
    lastVisit: '2024-05-15',
    observations: 'Muito energético. Precisa de contenção durante procedimentos.',
    services: [
      { id: 6, date: '2024-05-15', service: 'Banho', employee: 'Ana Tosadora', price: 45 }
    ]
  },
  {
    id: 4,
    name: 'Bella',
    species: 'cao',
    breed: 'Shih Tzu',
    owner: 'Carlos Oliveira',
    ownerPhone: '(11) 99999-3456',
    birthDate: '2018-06-05',
    gender: 'femea',
    size: 'pequeno',
    weight: 6.8,
    color: 'Tricolor',
    vaccines: ['V10', 'Antirrábica', 'Gripe Canina'],
    lastVisit: '2024-05-12',
    nextAppointment: '2024-05-30',
    observations: 'Cliente VIP. Prefere tosadora Ana. Sensível aos olhos.',
    services: [
      { id: 7, date: '2024-05-12', service: 'Banho e Tosa', employee: 'Ana Tosadora', price: 70 }
    ]
  },
  {
    id: 5,
    name: 'Thor',
    species: 'cao',
    breed: 'Pastor Alemão',
    owner: 'Fernanda Lima',
    ownerPhone: '(11) 99999-7890',
    birthDate: '2022-01-18',
    gender: 'macho',
    size: 'grande',
    weight: 35.2,
    color: 'Preto e Castanho',
    vaccines: ['V8', 'Antirrábica'],
    lastVisit: '2024-05-10',
    observations: 'Pet de porte grande. Requer dois funcionários para contenção.',
    services: [
      { id: 8, date: '2024-05-10', service: 'Banho e Tosa', employee: 'Maria Tosadora', price: 90 }
    ]
  }
];

const species = [
  { value: 'cao', label: 'Cão' },
  { value: 'gato', label: 'Gato' },
  { value: 'ave', label: 'Ave' },
  { value: 'roedor', label: 'Roedor' },
  { value: 'reptil', label: 'Réptil' },
  { value: 'outro', label: 'Outro' }
];

export function PetiumPets() {
  const [searchTerm, setSearchTerm] = useState('');
  const [speciesFilter, setSpeciesFilter] = useState('todos');
  const [sizeFilter, setSizeFilter] = useState('todos');
  const [showNewPet, setShowNewPet] = useState(false);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [showPetDetails, setShowPetDetails] = useState(false);

  const [newPet, setNewPet] = useState({
    name: '',
    species: '',
    breed: '',
    owner: '',
    ownerPhone: '',
    birthDate: '',
    gender: '',
    size: '',
    weight: 0,
    color: '',
    microchip: '',
    observations: ''
  });

  const filteredPets = pets.filter(pet => {
    const matchesSearch = searchTerm === '' || 
      pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pet.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pet.breed.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecies = speciesFilter === 'todos' || pet.species === speciesFilter;
    const matchesSize = sizeFilter === 'todos' || pet.size === sizeFilter;
    
    return matchesSearch && matchesSpecies && matchesSize;
  });

  const getSpeciesLabel = (species: string) => {
    const spec = species.find(s => s.value === species);
    return spec ? spec.label : species;
  };

  const getSpeciesIcon = (species: string) => {
    switch (species) {
      case 'cao': return '🐕';
      case 'gato': return '🐱';
      case 'ave': return '🐦';
      case 'roedor': return '🐹';
      case 'reptil': return '🦎';
      default: return '🐾';
    }
  };

  const getSizeColor = (size: string) => {
    switch (size) {
      case 'pequeno': return 'bg-green-100 text-green-800';
      case 'medio': return 'bg-yellow-100 text-yellow-800';
      case 'grande': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const calculateAge = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    const ageInMonths = (today.getFullYear() - birth.getFullYear()) * 12 + (today.getMonth() - birth.getMonth());
    
    if (ageInMonths < 12) {
      return `${ageInMonths} meses`;
    } else {
      const years = Math.floor(ageInMonths / 12);
      const months = ageInMonths % 12;
      return months > 0 ? `${years} anos e ${months} meses` : `${years} anos`;
    }
  };

  const isBirthday = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    return today.getMonth() === birth.getMonth() && today.getDate() === birth.getDate();
  };

  const handleSavePet = () => {
    console.log('Salvando pet:', newPet);
    setShowNewPet(false);
    setNewPet({
      name: '',
      species: '',
      breed: '',
      owner: '',
      ownerPhone: '',
      birthDate: '',
      gender: '',
      size: '',
      weight: 0,
      color: '',
      microchip: '',
      observations: ''
    });
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const totalServicesValue = (services: ServiceHistory[]) => {
    return services.reduce((sum, service) => sum + service.price, 0);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Pets</h1>
          <p className="text-muted-foreground">Gerencie as fichas e histórico dos pets</p>
        </div>
        
        <Dialog open={showNewPet} onOpenChange={setShowNewPet}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Novo Pet
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Novo Pet</DialogTitle>
              <DialogDescription>Cadastrar um novo pet no sistema</DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 max-h-[500px] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="petName">Nome do pet</Label>
                  <Input
                    id="petName"
                    placeholder="Nome do pet"
                    value={newPet.name}
                    onChange={(e) => setNewPet(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="petSpecies">Espécie</Label>
                  <Select value={newPet.species} onValueChange={(value) => setNewPet(prev => ({ ...prev, species: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      {species.map(spec => (
                        <SelectItem key={spec.value} value={spec.value}>
                          {spec.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="petBreed">Raça</Label>
                <Input
                  id="petBreed"
                  placeholder="Raça do pet"
                  value={newPet.breed}
                  onChange={(e) => setNewPet(prev => ({ ...prev, breed: e.target.value }))}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="petOwner">Proprietário</Label>
                  <Input
                    id="petOwner"
                    placeholder="Nome do proprietário"
                    value={newPet.owner}
                    onChange={(e) => setNewPet(prev => ({ ...prev, owner: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="petOwnerPhone">Telefone</Label>
                  <Input
                    id="petOwnerPhone"
                    placeholder="(11) 99999-9999"
                    value={newPet.ownerPhone}
                    onChange={(e) => setNewPet(prev => ({ ...prev, ownerPhone: e.target.value }))}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="petBirthDate">Nascimento</Label>
                  <Input
                    id="petBirthDate"
                    type="date"
                    value={newPet.birthDate}
                    onChange={(e) => setNewPet(prev => ({ ...prev, birthDate: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="petGender">Sexo</Label>
                  <Select value={newPet.gender} onValueChange={(value) => setNewPet(prev => ({ ...prev, gender: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sexo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="macho">Macho</SelectItem>
                      <SelectItem value="femea">Fêmea</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="petSize">Porte</Label>
                  <Select value={newPet.size} onValueChange={(value) => setNewPet(prev => ({ ...prev, size: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Porte" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pequeno">Pequeno</SelectItem>
                      <SelectItem value="medio">Médio</SelectItem>
                      <SelectItem value="grande">Grande</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="petWeight">Peso (kg)</Label>
                  <Input
                    id="petWeight"
                    type="number"
                    step="0.1"
                    value={newPet.weight}
                    onChange={(e) => setNewPet(prev => ({ ...prev, weight: Number(e.target.value) }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="petColor">Cor</Label>
                  <Input
                    id="petColor"
                    placeholder="Cor do pet"
                    value={newPet.color}
                    onChange={(e) => setNewPet(prev => ({ ...prev, color: e.target.value }))}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="petMicrochip">Microchip (opcional)</Label>
                <Input
                  id="petMicrochip"
                  placeholder="Número do microchip"
                  value={newPet.microchip}
                  onChange={(e) => setNewPet(prev => ({ ...prev, microchip: e.target.value }))}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="petObservations">Observações</Label>
                <Textarea
                  id="petObservations"
                  placeholder="Observações sobre o pet..."
                  value={newPet.observations}
                  onChange={(e) => setNewPet(prev => ({ ...prev, observations: e.target.value }))}
                />
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setShowNewPet(false)} className="flex-1">
                  Cancelar
                </Button>
                <Button onClick={handleSavePet} className="flex-1">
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
                <p className="text-sm text-muted-foreground">Total de Pets</p>
                <p className="text-2xl font-bold">{pets.length}</p>
              </div>
              <PawPrint className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Aniversariantes</p>
                <p className="text-2xl font-bold">{pets.filter(p => isBirthday(p.birthDate)).length}</p>
              </div>
              <Cake className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Cães</p>
                <p className="text-2xl font-bold">{pets.filter(p => p.species === 'cao').length}</p>
              </div>
              <div className="text-2xl">🐕</div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Gatos</p>
                <p className="text-2xl font-bold">{pets.filter(p => p.species === 'gato').length}</p>
              </div>
              <div className="text-2xl">🐱</div>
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
                placeholder="Buscar por nome, proprietário ou raça..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={speciesFilter} onValueChange={setSpeciesFilter}>
              <SelectTrigger className="w-[120px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todas Espécies</SelectItem>
                {species.map(spec => (
                  <SelectItem key={spec.value} value={spec.value}>
                    {spec.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={sizeFilter} onValueChange={setSizeFilter}>
              <SelectTrigger className="w-[120px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos Portes</SelectItem>
                <SelectItem value="pequeno">Pequeno</SelectItem>
                <SelectItem value="medio">Médio</SelectItem>
                <SelectItem value="grande">Grande</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Lista de Pets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPets.map((pet) => (
          <Card key={pet.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-2xl">
                      {getSpeciesIcon(pet.species)}
                    </div>
                    <div>
                      <h3 className="font-semibold flex items-center gap-2">
                        {pet.name}
                        {isBirthday(pet.birthDate) && (
                          <Badge variant="secondary" className="text-xs">
                            🎂 Aniversário!
                          </Badge>
                        )}
                      </h3>
                      <p className="text-sm text-muted-foreground">{pet.breed}</p>
                    </div>
                  </div>
                  <Badge className={getSizeColor(pet.size)}>
                    {pet.size}
                  </Badge>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Proprietário:</span>
                    <span className="font-medium">{pet.owner}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Idade:</span>
                    <span>{calculateAge(pet.birthDate)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Peso:</span>
                    <span>{pet.weight} kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Última visita:</span>
                    <span>{new Date(pet.lastVisit).toLocaleDateString('pt-BR')}</span>
                  </div>
                </div>
                
                {pet.nextAppointment && (
                  <div className="bg-muted/50 p-2 rounded-lg text-xs">
                    <strong>Próximo agendamento:</strong><br />
                    {new Date(pet.nextAppointment).toLocaleDateString('pt-BR')}
                  </div>
                )}
                
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => {
                      setSelectedPet(pet);
                      setShowPetDetails(true);
                    }}
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    Ver Ficha
                  </Button>
                  <Button variant="outline" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Modal de Detalhes do Pet */}
      <Dialog open={showPetDetails} onOpenChange={setShowPetDetails}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          {selectedPet && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-3">
                  <span className="text-2xl">{getSpeciesIcon(selectedPet.species)}</span>
                  {selectedPet.name}
                  {isBirthday(selectedPet.birthDate) && (
                    <Badge variant="secondary">🎂 Aniversário hoje!</Badge>
                  )}
                </DialogTitle>
                <DialogDescription>
                  {selectedPet.breed} • Proprietário: {selectedPet.owner}
                </DialogDescription>
              </DialogHeader>
              
              <Tabs defaultValue="info" className="w-full">
                <TabsList>
                  <TabsTrigger value="info">Informações</TabsTrigger>
                  <TabsTrigger value="health">Saúde</TabsTrigger>
                  <TabsTrigger value="services">Histórico de Serviços</TabsTrigger>
                </TabsList>
                
                <TabsContent value="info" className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Espécie</label>
                      <p className="font-medium">{getSpeciesLabel(selectedPet.species)}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Sexo</label>
                      <p className="font-medium capitalize">{selectedPet.gender}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Porte</label>
                      <p className="font-medium capitalize">{selectedPet.size}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Peso</label>
                      <p className="font-medium">{selectedPet.weight} kg</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Cor</label>
                      <p className="font-medium">{selectedPet.color}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Idade</label>
                      <p className="font-medium">{calculateAge(selectedPet.birthDate)}</p>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Contato do Proprietário</label>
                    <p className="font-medium">{selectedPet.ownerPhone}</p>
                  </div>
                  
                  {selectedPet.microchip && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Microchip</label>
                      <p className="font-medium">{selectedPet.microchip}</p>
                    </div>
                  )}
                  
                  {selectedPet.observations && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Observações</label>
                      <p className="font-medium bg-muted/50 p-3 rounded-lg">{selectedPet.observations}</p>
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="health" className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Stethoscope className="h-5 w-5" />
                      Vacinas Aplicadas
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedPet.vaccines.map((vaccine, index) => (
                        <Badge key={index} variant="outline" className="justify-center">
                          {vaccine}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-3">Última Consulta</h4>
                    <p>{new Date(selectedPet.lastVisit).toLocaleDateString('pt-BR')}</p>
                  </div>
                  
                  {selectedPet.nextAppointment && (
                    <div>
                      <h4 className="font-semibold mb-3">Próximo Agendamento</h4>
                      <p>{new Date(selectedPet.nextAppointment).toLocaleDateString('pt-BR')}</p>
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="services" className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold">Histórico de Serviços</h4>
                    <Badge variant="outline">
                      Total gasto: {formatCurrency(totalServicesValue(selectedPet.services))}
                    </Badge>
                  </div>
                  
                  <div className="space-y-3">
                    {selectedPet.services.map((service) => (
                      <div key={service.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium">{service.service}</div>
                          <div className="font-bold">{formatCurrency(service.price)}</div>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          <p>{new Date(service.date).toLocaleDateString('pt-BR')} • {service.employee}</p>
                          {service.notes && <p className="mt-1 italic">{service.notes}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}