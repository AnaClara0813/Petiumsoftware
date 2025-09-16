import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  Plus, 
  Filter, 
  Search, 
  MoreHorizontal,
  CheckCircle,
  AlertCircle,
  User,
  PawPrint,
  Phone,
  MapPin,
  Edit,
  Trash2,
  Eye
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
import { PetiumMascot } from './PetiumMascot';

interface Appointment {
  id: string;
  petName: string;
  ownerName: string;
  service: string;
  date: string;
  time: string;
  duration: number;
  status: 'agendado' | 'em-andamento' | 'concluido' | 'cancelado';
  price: number;
  notes?: string;
  phone: string;
  petPhoto?: string;
}

export function PetiumAgenda() {
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: '1',
      petName: 'Luna',
      ownerName: 'Maria Silva',
      service: 'Banho e Tosa Completa',
      date: '2024-01-16',
      time: '09:00',
      duration: 120,
      status: 'em-andamento',
      price: 80,
      phone: '(11) 99999-9999',
      notes: 'Pet nervoso, usar produtos hipoalergênicos'
    },
    {
      id: '2',
      petName: 'Max',
      ownerName: 'João Santos',
      service: 'Consulta Veterinária',
      date: '2024-01-16',
      time: '10:30',
      duration: 60,
      status: 'agendado',
      price: 120,
      phone: '(11) 88888-8888'
    },
    {
      id: '3',
      petName: 'Bella',
      ownerName: 'Ana Costa',
      service: 'Hidratação e Escovação',
      date: '2024-01-16',
      time: '11:00',
      duration: 90,
      status: 'agendado',
      price: 60,
      phone: '(11) 77777-7777'
    },
    {
      id: '4',
      petName: 'Thor',
      ownerName: 'Carlos Pereira',
      service: 'Corte de Unhas',
      date: '2024-01-16',
      time: '14:00',
      duration: 30,
      status: 'agendado',
      price: 25,
      phone: '(11) 66666-6666'
    },
    {
      id: '5',
      petName: 'Mimi',
      ownerName: 'Paula Santos',
      service: 'Banho Simples',
      date: '2024-01-16',
      time: '15:30',
      duration: 60,
      status: 'concluido',
      price: 45,
      phone: '(11) 55555-5555'
    }
  ]);

  const [selectedDate, setSelectedDate] = useState('2024-01-16');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('todos');
  const [showNewAppointment, setShowNewAppointment] = useState(false);
  const [mascotMessage, setMascotMessage] = useState('Oi! Vamos organizar sua agenda hoje? 📅');

  const statusConfig = {
    'agendado': { color: 'bg-blue-500', textColor: 'text-blue-700', bgColor: 'bg-blue-50', label: 'Agendado' },
    'em-andamento': { color: 'bg-orange-500', textColor: 'text-orange-700', bgColor: 'bg-orange-50', label: 'Em Andamento' },
    'concluido': { color: 'bg-green-500', textColor: 'text-green-700', bgColor: 'bg-green-50', label: 'Concluído' },
    'cancelado': { color: 'bg-red-500', textColor: 'text-red-700', bgColor: 'bg-red-50', label: 'Cancelado' }
  };

  const filteredAppointments = appointments.filter(appointment => {
    const matchesSearch = appointment.petName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.service.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'todos' || appointment.status === statusFilter;
    const matchesDate = appointment.date === selectedDate;
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const updateAppointmentStatus = (id: string, newStatus: Appointment['status']) => {
    setAppointments(prev => prev.map(apt => 
      apt.id === id ? { ...apt, status: newStatus } : apt
    ));
    
    if (newStatus === 'concluido') {
      setMascotMessage('Parabéns! Mais um atendimento concluído com sucesso! 🎉');
    } else if (newStatus === 'em-andamento') {
      setMascotMessage('Ótimo! Atendimento iniciado. Boa sorte! 💪');
    }
  };

  const getTodayStats = () => {
    const today = appointments.filter(apt => apt.date === selectedDate);
    return {
      total: today.length,
      concluidos: today.filter(apt => apt.status === 'concluido').length,
      emAndamento: today.filter(apt => apt.status === 'em-andamento').length,
      agendados: today.filter(apt => apt.status === 'agendado').length,
      faturamento: today.filter(apt => apt.status === 'concluido').reduce((sum, apt) => sum + apt.price, 0)
    };
  };

  const stats = getTodayStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold">Agenda Inteligente</h1>
          <p className="text-muted-foreground mt-1">
            Gerencie agendamentos com facilidade e inteligência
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
          
          <Dialog open={showNewAppointment} onOpenChange={setShowNewAppointment}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-primary to-secondary">
                <Plus className="mr-2 h-4 w-4" />
                Novo Agendamento
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Novo Agendamento</DialogTitle>
                <DialogDescription>
                  Agende um novo serviço para um pet
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Cliente</Label>
                    <Input placeholder="Nome do cliente" />
                  </div>
                  <div className="space-y-2">
                    <Label>Pet</Label>
                    <Input placeholder="Nome do pet" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Serviço</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o serviço" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="banho-tosa">Banho e Tosa</SelectItem>
                      <SelectItem value="consulta">Consulta Veterinária</SelectItem>
                      <SelectItem value="hidratacao">Hidratação</SelectItem>
                      <SelectItem value="unhas">Corte de Unhas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Data</Label>
                    <Input type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label>Horário</Label>
                    <Input type="time" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Observações</Label>
                  <Textarea placeholder="Observações especiais..." rows={3} />
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => setShowNewAppointment(false)}
                  >
                    Cancelar
                  </Button>
                  <Button 
                    className="flex-1 bg-gradient-to-r from-primary to-secondary"
                    onClick={() => setShowNewAppointment(false)}
                  >
                    Agendar
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="petium-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Hoje</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="petium-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Concluídos</p>
                <p className="text-2xl font-bold">{stats.concluidos}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="petium-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-500/10 rounded-lg flex items-center justify-center">
                <Clock className="h-5 w-5 text-orange-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Em Andamento</p>
                <p className="text-2xl font-bold">{stats.emAndamento}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="petium-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                <AlertCircle className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Agendados</p>
                <p className="text-2xl font-bold">{stats.agendados}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="petium-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                <span className="text-sm font-bold text-secondary">R$</span>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Faturado</p>
                <p className="text-2xl font-bold">R$ {stats.faturamento}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="petium-card">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="flex items-center gap-4 flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Buscar por pet, cliente ou serviço..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 w-80"
                />
              </div>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  <SelectItem value="agendado">Agendados</SelectItem>
                  <SelectItem value="em-andamento">Em Andamento</SelectItem>
                  <SelectItem value="concluido">Concluídos</SelectItem>
                  <SelectItem value="cancelado">Cancelados</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2">
              <Label htmlFor="date" className="text-sm font-medium">Data:</Label>
              <Input
                id="date"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-auto"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Appointments List */}
      <div className="space-y-4">
        {filteredAppointments.length === 0 ? (
          <Card className="petium-card">
            <CardContent className="p-12 text-center">
              <PawPrint className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-heading text-lg font-semibold mb-2">Nenhum agendamento encontrado</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm || statusFilter !== 'todos' 
                  ? 'Tente ajustar os filtros de busca'
                  : 'Que tal agendar o primeiro atendimento do dia?'
                }
              </p>
              <Button 
                onClick={() => setShowNewAppointment(true)}
                className="bg-gradient-to-r from-primary to-secondary"
              >
                <Plus className="mr-2 h-4 w-4" />
                Novo Agendamento
              </Button>
            </CardContent>
          </Card>
        ) : (
          filteredAppointments.map((appointment) => {
            const statusInfo = statusConfig[appointment.status];
            return (
              <Card key={appointment.id} className="petium-card hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={appointment.petPhoto} />
                        <AvatarFallback>
                          {appointment.petName[0].toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <h3 className="font-semibold text-lg">{appointment.petName}</h3>
                          <Badge 
                            variant="secondary" 
                            className={`${statusInfo.textColor} ${statusInfo.bgColor} border-0`}
                          >
                            <div className={`w-2 h-2 rounded-full ${statusInfo.color} mr-2`} />
                            {statusInfo.label}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            {appointment.ownerName}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {appointment.time} ({appointment.duration}min)
                          </div>
                          <div className="flex items-center gap-1">
                            <Phone className="h-4 w-4" />
                            {appointment.phone}
                          </div>
                        </div>
                        <p className="text-sm font-medium text-primary">{appointment.service}</p>
                        {appointment.notes && (
                          <p className="text-sm text-muted-foreground italic">"{appointment.notes}"</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-lg font-bold text-secondary">R$ {appointment.price}</p>
                        <p className="text-sm text-muted-foreground">Valor do serviço</p>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2">
                        {appointment.status === 'agendado' && (
                          <Button
                            size="sm"
                            onClick={() => updateAppointmentStatus(appointment.id, 'em-andamento')}
                            className="bg-orange-500 hover:bg-orange-600"
                          >
                            Iniciar
                          </Button>
                        )}
                        
                        {appointment.status === 'em-andamento' && (
                          <Button
                            size="sm"
                            onClick={() => updateAppointmentStatus(appointment.id, 'concluido')}
                            className="bg-green-500 hover:bg-green-600"
                          >
                            Concluir
                          </Button>
                        )}

                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        
                        <Button variant="outline" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}