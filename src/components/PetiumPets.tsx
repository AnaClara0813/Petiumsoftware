import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Heart, 
  Calendar, 
  Award, 
  Phone,
  MapPin,
  Edit,
  MoreHorizontal,
  Camera,
  FileText,
  Stethoscope,
  Dog,
  Cat,
  PawPrint,
  Star
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { PetiumMascot } from './PetiumMascot';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Pet {
  id: string;
  name: string;
  species: 'dog' | 'cat' | 'other';
  breed: string;
  age: number;
  weight: number;
  ownerName: string;
  ownerPhone: string;
  photo?: string;
  lastVisit: string;
  nextAppointment?: string;
  notes: string;
  vaccinations: Array<{
    name: string;
    date: string;
    nextDue: string;
  }>;
  visits: Array<{
    date: string;
    service: string;
    notes: string;
    photos?: string[];
  }>;
  preferences: string[];
  loyalty: {
    visits: number;
    points: number;
    level: 'Bronze' | 'Prata' | 'Ouro' | 'Platina';
  };
}

export function PetiumPets() {
  const [pets, setPets] = useState<Pet[]>([
    {
      id: '1',
      name: 'Luna',
      species: 'dog',
      breed: 'Golden Retriever',
      age: 3,
      weight: 28.5,
      ownerName: 'Maria Silva',
      ownerPhone: '(11) 99999-9999',
      lastVisit: '2024-01-10',
      nextAppointment: '2024-01-16',
      notes: 'Pet dócil, gosta de carinho. Evitar produtos com fragrância forte.',
      vaccinations: [
        { name: 'V10', date: '2023-12-15', nextDue: '2024-12-15' },
        { name: 'Antirrábica', date: '2023-11-20', nextDue: '2024-11-20' }
      ],
      visits: [
        { 
          date: '2024-01-10', 
          service: 'Banho e Tosa', 
          notes: 'Comportamento excelente, resultado ótimo',
        },
        { 
          date: '2023-12-20', 
          service: 'Consulta Veterinária', 
          notes: 'Check-up de rotina, tudo normal'
        }
      ],
      preferences: ['Água morna', 'Secagem suave', 'Produtos hipoalergênicos'],
      loyalty: {
        visits: 12,
        points: 360,
        level: 'Ouro'
      }
    },
    {
      id: '2',
      name: 'Max',
      species: 'dog',
      breed: 'Poodle',
      age: 5,
      weight: 8.2,
      ownerName: 'João Santos',
      ownerPhone: '(11) 88888-8888',
      lastVisit: '2024-01-08',
      notes: 'Pet um pouco nervoso, precisa de paciência.',
      vaccinations: [
        { name: 'V10', date: '2023-10-10', nextDue: '2024-10-10' }
      ],
      visits: [
        { 
          date: '2024-01-08', 
          service: 'Tosa Higiênica', 
          notes: 'Precisou de contenção suave'
        }
      ],
      preferences: ['Ambiente calmo', 'Movimentos lentos'],
      loyalty: {
        visits: 8,
        points: 240,
        level: 'Prata'
      }
    },
    {
      id: '3',
      name: 'Bella',
      species: 'cat',
      breed: 'Persa',
      age: 2,
      weight: 4.1,
      ownerName: 'Ana Costa',
      ownerPhone: '(11) 77777-7777',
      lastVisit: '2024-01-05',
      notes: 'Gata muito dócil, adora escovação.',
      vaccinations: [
        { name: 'V4', date: '2023-09-15', nextDue: '2024-09-15' }
      ],
      visits: [
        { 
          date: '2024-01-05', 
          service: 'Escovação e Hidratação', 
          notes: 'Adorou o atendimento, muito calma'
        }
      ],
      preferences: ['Escovação delicada', 'Ambiente silencioso'],
      loyalty: {
        visits: 6,
        points: 180,
        level: 'Bronze'
      }
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [speciesFilter, setSpeciesFilter] = useState('all');
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [showNewPet, setShowNewPet] = useState(false);
  const [mascotMessage, setMascotMessage] = useState('Oi! Vamos cuidar bem de todos os peludos? 🐾');

  const filteredPets = pets.filter(pet => {
    const matchesSearch = pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pet.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pet.breed.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecies = speciesFilter === 'all' || pet.species === speciesFilter;
    
    return matchesSearch && matchesSpecies;
  });

  const getSpeciesIcon = (species: string) => {
    switch (species) {
      case 'dog': return Dog;
      case 'cat': return Cat;
      default: return PawPrint;
    }
  };

  const getLoyaltyColor = (level: string) => {
    switch (level) {
      case 'Bronze': return 'text-amber-600 bg-amber-50';
      case 'Prata': return 'text-gray-600 bg-gray-50';
      case 'Ouro': return 'text-yellow-600 bg-yellow-50';
      case 'Platina': return 'text-purple-600 bg-purple-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getNextVaccination = (vaccinations: Pet['vaccinations']) => {
    if (vaccinations.length === 0) return null;
    
    const next = vaccinations.reduce((earliest, vacc) => {
      return new Date(vacc.nextDue) < new Date(earliest.nextDue) ? vacc : earliest;
    });
    
    const daysUntil = Math.ceil((new Date(next.nextDue).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return { ...next, daysUntil };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold">Gestão de Pets</h1>
          <p className="text-muted-foreground mt-1">
            Fichas completas com histórico e linha do tempo visual
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <PetiumMascot 
            size="md"
            mood="happy"
            message={mascotMessage}
            showBubble={true}
            customizations={{ name: "Rex" }}
          />
          
          <Dialog open={showNewPet} onOpenChange={setShowNewPet}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-primary to-secondary">
                <Plus className="mr-2 h-4 w-4" />
                Cadastrar Pet
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Novo Pet</DialogTitle>
                <DialogDescription>
                  Cadastre um novo amiguinho na família PETIUM
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Nome do Pet</Label>
                    <Input placeholder="Ex: Luna" />
                  </div>
                  <div className="space-y-2">
                    <Label>Espécie</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dog">Cachorro</SelectItem>
                        <SelectItem value="cat">Gato</SelectItem>
                        <SelectItem value="other">Outro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Raça</Label>
                    <Input placeholder="Ex: Golden Retriever" />
                  </div>
                  <div className="space-y-2">
                    <Label>Idade</Label>
                    <Input type="number" placeholder="Anos" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Tutor</Label>
                  <Input placeholder="Nome do tutor" />
                </div>
                <div className="space-y-2">
                  <Label>Observações</Label>
                  <Textarea placeholder="Comportamento, preferências, alergias..." rows={3} />
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => setShowNewPet(false)}
                  >
                    Cancelar
                  </Button>
                  <Button 
                    className="flex-1 bg-gradient-to-r from-primary to-secondary"
                    onClick={() => setShowNewPet(false)}
                  >
                    Cadastrar
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="petium-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <PawPrint className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total de Pets</p>
                <p className="text-2xl font-bold">{pets.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="petium-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-pet-warm/10 rounded-lg flex items-center justify-center">
                <Dog className="h-5 w-5 text-pet-warm" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Cachorros</p>
                <p className="text-2xl font-bold">{pets.filter(p => p.species === 'dog').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="petium-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-pet-trust/10 rounded-lg flex items-center justify-center">
                <Cat className="h-5 w-5 text-pet-trust" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Gatos</p>
                <p className="text-2xl font-bold">{pets.filter(p => p.species === 'cat').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="petium-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                <Star className="h-5 w-5 text-secondary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">VIPs</p>
                <p className="text-2xl font-bold">{pets.filter(p => p.loyalty.level === 'Ouro' || p.loyalty.level === 'Platina').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="petium-card">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Buscar por nome, tutor ou raça..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>

            <Select value={speciesFilter} onValueChange={setSpeciesFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Espécie" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="dog">Cachorros</SelectItem>
                <SelectItem value="cat">Gatos</SelectItem>
                <SelectItem value="other">Outros</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Pets Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredPets.map((pet) => {
          const SpeciesIcon = getSpeciesIcon(pet.species);
          const nextVacc = getNextVaccination(pet.vaccinations);
          
          return (
            <Card key={pet.id} className="petium-card hover:shadow-lg transition-all duration-300 group">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-16 w-16 border-2 border-primary/20">
                      <AvatarImage src={pet.photo} />
                      <AvatarFallback className="bg-gradient-to-r from-primary/10 to-secondary/10">
                        <SpeciesIcon className="h-8 w-8 text-primary" />
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-xl flex items-center gap-2">
                        {pet.name}
                        <Badge className={getLoyaltyColor(pet.loyalty.level)}>
                          {pet.loyalty.level}
                        </Badge>
                      </CardTitle>
                      <CardDescription>
                        {pet.breed} • {pet.age} anos • {pet.weight}kg
                      </CardDescription>
                      <p className="text-sm text-muted-foreground">
                        Tutor: {pet.ownerName}
                      </p>
                    </div>
                  </div>
                  
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Quick Info */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Última visita</p>
                    <p className="font-medium">{new Date(pet.lastVisit).toLocaleDateString('pt-BR')}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Pontos fidelidade</p>
                    <p className="font-medium">{pet.loyalty.points} pts</p>
                  </div>
                </div>

                {/* Next Vaccination Alert */}
                {nextVacc && nextVacc.daysUntil <= 30 && (
                  <div className={`p-3 rounded-lg ${nextVacc.daysUntil <= 7 ? 'bg-red-50 border border-red-200' : 'bg-yellow-50 border border-yellow-200'}`}>
                    <p className="text-sm font-medium">
                      {nextVacc.daysUntil <= 7 ? '🚨 Vacina em atraso!' : '⚠️ Vacina próxima'}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {nextVacc.name} - {nextVacc.daysUntil > 0 ? `${nextVacc.daysUntil} dias` : 'Vencida'}
                    </p>
                  </div>
                )}

                {/* Next Appointment */}
                {pet.nextAppointment && (
                  <div className="p-3 bg-primary/5 rounded-lg border border-primary/20">
                    <p className="text-sm font-medium text-primary">📅 Próximo agendamento</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(pet.nextAppointment).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => setSelectedPet(pet)}
                  >
                    <FileText className="mr-1 h-4 w-4" />
                    Ver Ficha
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="flex-1"
                  >
                    <Calendar className="mr-1 h-4 w-4" />
                    Agendar
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Pet Details Modal */}
      <Dialog open={!!selectedPet} onOpenChange={() => setSelectedPet(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={selectedPet?.photo} />
                <AvatarFallback>
                  {selectedPet && (() => {
                    const SpeciesIcon = getSpeciesIcon(selectedPet.species);
                    return <SpeciesIcon className="h-6 w-6" />;
                  })()}
                </AvatarFallback>
              </Avatar>
              <div>
                <span className="text-xl">{selectedPet?.name}</span>
                <p className="text-sm text-muted-foreground font-normal">
                  Ficha completa e histórico
                </p>
              </div>
            </DialogTitle>
          </DialogHeader>

          {selectedPet && (
            <Tabs defaultValue="info" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="info">Informações</TabsTrigger>
                <TabsTrigger value="history">Histórico</TabsTrigger>
                <TabsTrigger value="health">Saúde</TabsTrigger>
                <TabsTrigger value="loyalty">Fidelidade</TabsTrigger>
              </TabsList>

              <div className="max-h-[60vh] overflow-y-auto">
                <TabsContent value="info" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Dados Básicos</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Nome</Label>
                        <p className="font-medium">{selectedPet.name}</p>
                      </div>
                      <div>
                        <Label>Raça</Label>
                        <p className="font-medium">{selectedPet.breed}</p>
                      </div>
                      <div>
                        <Label>Idade</Label>
                        <p className="font-medium">{selectedPet.age} anos</p>
                      </div>
                      <div>
                        <Label>Peso</Label>
                        <p className="font-medium">{selectedPet.weight} kg</p>
                      </div>
                      <div>
                        <Label>Tutor</Label>
                        <p className="font-medium">{selectedPet.ownerName}</p>
                      </div>
                      <div>
                        <Label>Telefone</Label>
                        <p className="font-medium">{selectedPet.ownerPhone}</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Observações e Preferências</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="mb-4">{selectedPet.notes}</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedPet.preferences.map((pref, index) => (
                          <Badge key={index} variant="secondary">{pref}</Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="history" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Linha do Tempo de Visitas</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {selectedPet.visits.map((visit, index) => (
                          <div key={index} className="flex gap-4 p-4 border rounded-lg">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                              <Stethoscope className="h-5 w-5 text-primary" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="font-semibold">{visit.service}</h4>
                                <Badge variant="outline">
                                  {new Date(visit.date).toLocaleDateString('pt-BR')}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">{visit.notes}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="health" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Cartão de Vacinação</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {selectedPet.vaccinations.map((vacc, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                            <div>
                              <h4 className="font-semibold">{vacc.name}</h4>
                              <p className="text-sm text-muted-foreground">
                                Aplicada em: {new Date(vacc.date).toLocaleDateString('pt-BR')}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium">Próxima dose:</p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(vacc.nextDue).toLocaleDateString('pt-BR')}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="loyalty" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Programa de Fidelidade</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="text-center">
                        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${getLoyaltyColor(selectedPet.loyalty.level)}`}>
                          <Award className="h-5 w-5" />
                          <span className="font-semibold">Nível {selectedPet.loyalty.level}</span>
                        </div>
                        <p className="text-2xl font-bold mt-2">{selectedPet.loyalty.points} pontos</p>
                        <p className="text-sm text-muted-foreground">{selectedPet.loyalty.visits} visitas realizadas</p>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progresso para Platina</span>
                          <span>75%</span>
                        </div>
                        <Progress value={75} className="h-2" />
                        <p className="text-xs text-muted-foreground">Faltam 125 pontos para o próximo nível</p>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div className="p-3 bg-accent rounded-lg">
                          <p className="text-sm text-muted-foreground">Desconto atual</p>
                          <p className="font-bold text-lg">15%</p>
                        </div>
                        <div className="p-3 bg-accent rounded-lg">
                          <p className="text-sm text-muted-foreground">Economia total</p>
                          <p className="font-bold text-lg">R$ 340</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </div>
            </Tabs>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}