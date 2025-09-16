import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  Plus, 
  Search, 
  Filter, 
  ChevronLeft, 
  ChevronRight,
  Edit,
  Trash2,
  Phone,
  MessageCircle,
  CheckCircle,
  X
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';

interface Appointment {
  id: number;
  date: string;
  time: string;
  pet: string;
  owner: string;
  phone: string;
  service: string;
  employee: string;
  status: 'confirmado' | 'pendente' | 'concluido' | 'cancelado';
  price: number;
  notes?: string;
}

const appointments: Appointment[] = [
  {
    id: 1,
    date: '2024-05-20',
    time: '09:00',
    pet: 'Buddy',
    owner: 'Maria Silva',
    phone: '(11) 99999-1234',
    service: 'Banho e Tosa',
    employee: 'Ana Tosadora',
    status: 'confirmado',
    price: 80,
    notes: 'Cliente preferencial, usar shampoo hipoalergênico'
  },
  {
    id: 2,
    date: '2024-05-20',
    time: '10:30',
    pet: 'Luna',
    owner: 'João Santos',
    phone: '(11) 99999-5678',
    service: 'Consulta Veterinária',
    employee: 'Dr. Carlos Vet',
    status: 'pendente',
    price: 120,
    notes: 'Primeira consulta, trazer carteira de vacinação'
  },
  {
    id: 3,
    date: '2024-05-20',
    time: '14:00',
    pet: 'Max',
    owner: 'Ana Costa',
    phone: '(11) 99999-9012',
    service: 'Banho',
    employee: 'Ana Tosadora',
    status: 'confirmado',
    price: 45
  },
  {
    id: 4,
    date: '2024-05-20',
    time: '15:30',
    pet: 'Bella',
    owner: 'Carlos Oliveira',
    phone: '(11) 99999-3456',
    service: 'Tosa',
    employee: 'Ana Tosadora',
    status: 'confirmado',
    price: 60
  },
  {
    id: 5,
    date: '2024-05-20',
    time: '16:00',
    pet: 'Thor',
    owner: 'Fernanda Lima',
    phone: '(11) 99999-7890',
    service: 'Banho e Tosa',
    employee: 'Maria Tosadora',
    status: 'pendente',
    price: 85
  }
];

const services = [
  'Banho',
  'Tosa',
  'Banho e Tosa',
  'Consulta Veterinária',
  'Vacinação',
  'Corte de Unhas',
  'Limpeza de Ouvidos'
];

const employees = [
  'Ana Tosadora',
  'Maria Tosadora',
  'Dr. Carlos Vet',
  'Dra. Patricia Vet'
];

export function PetiumAgenda() {
  const [selectedDate, setSelectedDate] = useState('2024-05-20');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('todos');
  const [employeeFilter, setEmployeeFilter] = useState('todos');
  const [showNewAppointment, setShowNewAppointment] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);

  const [newAppointment, setNewAppointment] = useState({
    date: selectedDate,
    time: '',
    pet: '',
    owner: '',
    phone: '',
    service: '',
    employee: '',
    price: 0,
    notes: ''
  });

  const filteredAppointments = appointments.filter(appointment => {
    const matchesDate = appointment.date === selectedDate;
    const matchesSearch = searchTerm === '' || 
      appointment.pet.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.owner.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'todos' || appointment.status === statusFilter;
    const matchesEmployee = employeeFilter === 'todos' || appointment.employee === employeeFilter;
    
    return matchesDate && matchesSearch && matchesStatus && matchesEmployee;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmado': return 'bg-green-100 text-green-800';
      case 'pendente': return 'bg-yellow-100 text-yellow-800';
      case 'concluido': return 'bg-blue-100 text-blue-800';
      case 'cancelado': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'confirmado': return 'Confirmado';
      case 'pendente': return 'Pendente';
      case 'concluido': return 'Concluído';
      case 'cancelado': return 'Cancelado';
      default: return status;
    }
  };

  const handleSaveAppointment = () => {
    // Aqui salvaria o agendamento no banco de dados
    console.log('Salvando agendamento:', newAppointment);
    setShowNewAppointment(false);
    setNewAppointment({
      date: selectedDate,
      time: '',
      pet: '',
      owner: '',
      phone: '',
      service: '',
      employee: '',
      price: 0,
      notes: ''
    });
  };

  const changeDate = (direction: 'prev' | 'next') => {
    const currentDate = new Date(selectedDate);
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + (direction === 'next' ? 1 : -1));
    setSelectedDate(newDate.toISOString().split('T')[0]);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Agenda</h1>
          <p className="text-muted-foreground">Gerencie os agendamentos do seu petshop</p>
        </div>
        
        <Dialog open={showNewAppointment} onOpenChange={setShowNewAppointment}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Novo Agendamento
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Novo Agendamento</DialogTitle>
              <DialogDescription>Criar um novo agendamento para um cliente</DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Data</Label>
                  <Input
                    id="date"
                    type="date"
                    value={newAppointment.date}
                    onChange={(e) => setNewAppointment(prev => ({ ...prev, date: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Horário</Label>
                  <Input
                    id="time"
                    type="time"
                    value={newAppointment.time}
                    onChange={(e) => setNewAppointment(prev => ({ ...prev, time: e.target.value }))}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="owner">Cliente</Label>
                <Input
                  id="owner"
                  placeholder="Nome do cliente"
                  value={newAppointment.owner}
                  onChange={(e) => setNewAppointment(prev => ({ ...prev, owner: e.target.value }))}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="pet">Pet</Label>
                <Input
                  id="pet"
                  placeholder="Nome do pet"
                  value={newAppointment.pet}
                  onChange={(e) => setNewAppointment(prev => ({ ...prev, pet: e.target.value }))}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="phone">Telefone</Label>
                <Input
                  id="phone"
                  placeholder="(11) 99999-9999"
                  value={newAppointment.phone}
                  onChange={(e) => setNewAppointment(prev => ({ ...prev, phone: e.target.value }))}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="service">Serviço</Label>
                <Select value={newAppointment.service} onValueChange={(value) => setNewAppointment(prev => ({ ...prev, service: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o serviço" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map(service => (
                      <SelectItem key={service} value={service}>{service}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="employee">Funcionário</Label>
                <Select value={newAppointment.employee} onValueChange={(value) => setNewAppointment(prev => ({ ...prev, employee: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o funcionário" />
                  </SelectTrigger>
                  <SelectContent>
                    {employees.map(employee => (
                      <SelectItem key={employee} value={employee}>{employee}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="price">Preço (R$)</Label>
                <Input
                  id="price"
                  type="number"
                  placeholder="0,00"
                  value={newAppointment.price}
                  onChange={(e) => setNewAppointment(prev => ({ ...prev, price: Number(e.target.value) }))}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="notes">Observações</Label>
                <Textarea
                  id="notes"
                  placeholder="Observações sobre o atendimento..."
                  value={newAppointment.notes}
                  onChange={(e) => setNewAppointment(prev => ({ ...prev, notes: e.target.value }))}
                />
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setShowNewAppointment(false)} className="flex-1">
                  Cancelar
                </Button>
                <Button onClick={handleSaveAppointment} className="flex-1">
                  Salvar
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Navegação de Data e Filtros */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Navegação de Data */}
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => changeDate('prev')}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="text-center min-w-[200px]">
                <p className="font-medium capitalize">{formatDate(selectedDate)}</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => changeDate('next')}>
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="max-w-[150px]"
              />
            </div>

            {/* Filtros */}
            <div className="flex gap-2 flex-1">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Buscar por pet ou cliente..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos Status</SelectItem>
                  <SelectItem value="confirmado">Confirmado</SelectItem>
                  <SelectItem value="pendente">Pendente</SelectItem>
                  <SelectItem value="concluido">Concluído</SelectItem>
                  <SelectItem value="cancelado">Cancelado</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={employeeFilter} onValueChange={setEmployeeFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos Funcionários</SelectItem>
                  {employees.map(employee => (
                    <SelectItem key={employee} value={employee}>{employee}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lista de Agendamentos */}
      <div className="space-y-4">
        {filteredAppointments.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-medium mb-2">Nenhum agendamento encontrado</h3>
              <p className="text-muted-foreground mb-4">
                Não há agendamentos para esta data ou critério de busca.
              </p>
              <Button onClick={() => setShowNewAppointment(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Criar Agendamento
              </Button>
            </CardContent>
          </Card>
        ) : (
          filteredAppointments.map((appointment) => (
            <Card key={appointment.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="font-bold text-lg">{appointment.time}</span>
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{appointment.pet}</h3>
                        <Badge className={getStatusColor(appointment.status)}>
                          {getStatusLabel(appointment.status)}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{appointment.owner}</p>
                      <p className="text-sm font-medium">{appointment.service}</p>
                      <p className="text-sm text-muted-foreground">com {appointment.employee}</p>
                    </div>
                    
                    <div className="text-right">
                      <p className="font-bold text-lg">R$ {appointment.price}</p>
                      <p className="text-sm text-muted-foreground">{appointment.phone}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MessageCircle className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    {appointment.status === 'pendente' && (
                      <Button variant="ghost" size="sm" className="text-green-600">
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                    )}
                    <Button variant="ghost" size="sm" className="text-red-600">
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                
                {appointment.notes && (
                  <div className="mt-3 p-2 bg-muted rounded-md">
                    <p className="text-sm">{appointment.notes}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Resumo do Dia */}
      <Card>
        <CardHeader>
          <CardTitle>Resumo do Dia</CardTitle>
          <CardDescription>Estatísticas para {formatDate(selectedDate)}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">{filteredAppointments.length}</p>
              <p className="text-sm text-muted-foreground">Total de Agendamentos</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">
                {filteredAppointments.filter(a => a.status === 'confirmado').length}
              </p>
              <p className="text-sm text-muted-foreground">Confirmados</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-yellow-600">
                {filteredAppointments.filter(a => a.status === 'pendente').length}
              </p>
              <p className="text-sm text-muted-foreground">Pendentes</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">
                R$ {filteredAppointments.reduce((sum, a) => sum + a.price, 0)}
              </p>
              <p className="text-sm text-muted-foreground">Faturamento Previsto</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}