import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import { Badge } from "@/shared/components/ui/badge";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/shared/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { 
  Calendar, 
  ChevronLeft, 
  ChevronRight,
  BedDouble,
  PartyPopper,
  Check,
  X,
  Edit,
  Save
} from "lucide-react";
import { useToast } from "@/shared/hooks/use-toast";
import { format, addDays, startOfWeek, addWeeks, subWeeks, isSameDay, parseISO } from 'date-fns';
import { pt } from 'date-fns/locale';

interface RoomAvailability {
  id: string;
  name: string;
  totalRooms: number;
  dates: Record<string, { available: number; blocked: number; price?: number }>;
}

interface EventSpaceAvailability {
  id: string;
  name: string;
  dates: Record<string, { available: boolean; bookedBy?: string; price?: number }>;
}

export default function AvailabilityPage() {
  const { toast } = useToast();
  const [currentWeek, setCurrentWeek] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }));
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [editingItem, setEditingItem] = useState<{ type: 'room' | 'event'; id: string; date: string } | null>(null);

  const [roomAvailability, setRoomAvailability] = useState<RoomAvailability[]>([
    {
      id: "1",
      name: "Quarto Standard",
      totalRooms: 10,
      dates: {
        [format(new Date(), 'yyyy-MM-dd')]: { available: 7, blocked: 0, price: 5500 },
        [format(addDays(new Date(), 1), 'yyyy-MM-dd')]: { available: 5, blocked: 2, price: 5500 },
        [format(addDays(new Date(), 2), 'yyyy-MM-dd')]: { available: 8, blocked: 0, price: 6500 },
        [format(addDays(new Date(), 3), 'yyyy-MM-dd')]: { available: 4, blocked: 1, price: 6500 },
      }
    },
    {
      id: "2",
      name: "Suite Executiva",
      totalRooms: 8,
      dates: {
        [format(new Date(), 'yyyy-MM-dd')]: { available: 5, blocked: 0, price: 12000 },
        [format(addDays(new Date(), 1), 'yyyy-MM-dd')]: { available: 3, blocked: 1, price: 12000 },
        [format(addDays(new Date(), 2), 'yyyy-MM-dd')]: { available: 6, blocked: 0, price: 14000 },
      }
    },
    {
      id: "3",
      name: "Quarto Familiar",
      totalRooms: 6,
      dates: {
        [format(new Date(), 'yyyy-MM-dd')]: { available: 3, blocked: 0, price: 9000 },
        [format(addDays(new Date(), 1), 'yyyy-MM-dd')]: { available: 2, blocked: 1, price: 9000 },
      }
    }
  ]);

  const [eventSpaceAvailability, setEventSpaceAvailability] = useState<EventSpaceAvailability[]>([
    {
      id: "1",
      name: "Salão de Conferências",
      dates: {
        [format(new Date(), 'yyyy-MM-dd')]: { available: true, price: 35000 },
        [format(addDays(new Date(), 1), 'yyyy-MM-dd')]: { available: false, bookedBy: "Empresa ABC", price: 35000 },
        [format(addDays(new Date(), 2), 'yyyy-MM-dd')]: { available: true, price: 35000 },
      }
    },
    {
      id: "2",
      name: "Salão de Festas",
      dates: {
        [format(new Date(), 'yyyy-MM-dd')]: { available: false, bookedBy: "Casamento Silva", price: 55000 },
        [format(addDays(new Date(), 1), 'yyyy-MM-dd')]: { available: true, price: 55000 },
      }
    },
    {
      id: "3",
      name: "Sala de Reuniões",
      dates: {
        [format(new Date(), 'yyyy-MM-dd')]: { available: true, price: 12000 },
        [format(addDays(new Date(), 1), 'yyyy-MM-dd')]: { available: true, price: 12000 },
      }
    }
  ]);

  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(currentWeek, i));

  const handlePreviousWeek = () => setCurrentWeek(subWeeks(currentWeek, 1));
  const handleNextWeek = () => setCurrentWeek(addWeeks(currentWeek, 1));

  const getRoomDateInfo = (room: RoomAvailability, dateStr: string) => {
    return room.dates[dateStr] || { available: room.totalRooms, blocked: 0 };
  };

  const getEventDateInfo = (space: EventSpaceAvailability, dateStr: string) => {
    return space.dates[dateStr] || { available: true };
  };

  const getAvailabilityColor = (available: number, total: number) => {
    const ratio = available / total;
    if (ratio === 0) return "bg-red-100 text-red-800";
    if (ratio < 0.3) return "bg-orange-100 text-orange-800";
    if (ratio < 0.7) return "bg-yellow-100 text-yellow-800";
    return "bg-green-100 text-green-800";
  };

  const handleUpdateRoomAvailability = (roomId: string, dateStr: string, available: number, blocked: number) => {
    setRoomAvailability(prev => prev.map(room => {
      if (room.id !== roomId) return room;
      return {
        ...room,
        dates: {
          ...room.dates,
          [dateStr]: { 
            ...room.dates[dateStr], 
            available, 
            blocked 
          }
        }
      };
    }));
    toast({
      title: "Disponibilidade atualizada",
      description: "A disponibilidade foi atualizada com sucesso."
    });
    setEditingItem(null);
  };

  const handleToggleEventAvailability = (spaceId: string, dateStr: string) => {
    setEventSpaceAvailability(prev => prev.map(space => {
      if (space.id !== spaceId) return space;
      const current = space.dates[dateStr] || { available: true };
      return {
        ...space,
        dates: {
          ...space.dates,
          [dateStr]: { 
            ...current, 
            available: !current.available,
            bookedBy: current.available ? "Bloqueado manualmente" : undefined
          }
        }
      };
    }));
    toast({
      title: "Status atualizado",
      description: "O status do espaço foi atualizado."
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Disponibilidade</h1>
          <p className="text-gray-600">Gerencie a disponibilidade de quartos e espaços de eventos</p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" onClick={handlePreviousWeek}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gray-500" />
            <span className="font-medium">
              {format(currentWeek, "d 'de' MMMM", { locale: pt })} - {format(addDays(currentWeek, 6), "d 'de' MMMM, yyyy", { locale: pt })}
            </span>
          </div>
          <Button variant="outline" size="sm" onClick={handleNextWeek}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
        <Button 
          variant="outline" 
          onClick={() => setCurrentWeek(startOfWeek(new Date(), { weekStartsOn: 1 }))}
        >
          Hoje
        </Button>
      </div>

      <Tabs defaultValue="rooms" className="space-y-6">
        <TabsList>
          <TabsTrigger value="rooms" className="flex items-center gap-2">
            <BedDouble className="w-4 h-4" />
            Quartos
          </TabsTrigger>
          <TabsTrigger value="events" className="flex items-center gap-2">
            <PartyPopper className="w-4 h-4" />
            Espaços de Eventos
          </TabsTrigger>
        </TabsList>

        <TabsContent value="rooms">
          <Card>
            <CardHeader>
              <CardTitle>Disponibilidade de Quartos</CardTitle>
              <CardDescription>Visualize e ajuste a disponibilidade por tipo de quarto</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium text-gray-600 min-w-[180px]">Tipo de Quarto</th>
                      {weekDays.map((day) => (
                        <th key={day.toISOString()} className="text-center py-3 px-2 font-medium text-gray-600 min-w-[100px]">
                          <div className="flex flex-col">
                            <span className="text-xs uppercase">
                              {format(day, 'EEE', { locale: pt })}
                            </span>
                            <span className={`text-sm ${isSameDay(day, new Date()) ? 'text-emerald-600 font-bold' : ''}`}>
                              {format(day, 'd')}
                            </span>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {roomAvailability.map((room) => (
                      <tr key={room.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <BedDouble className="w-4 h-4 text-emerald-600" />
                            <div>
                              <span className="font-medium text-gray-900">{room.name}</span>
                              <p className="text-xs text-gray-500">{room.totalRooms} quartos total</p>
                            </div>
                          </div>
                        </td>
                        {weekDays.map((day) => {
                          const dateStr = format(day, 'yyyy-MM-dd');
                          const info = getRoomDateInfo(room, dateStr);
                          const isEditing = editingItem?.type === 'room' && editingItem?.id === room.id && editingItem?.date === dateStr;
                          
                          return (
                            <td key={dateStr} className="py-3 px-2 text-center">
                              {isEditing ? (
                                <div className="flex flex-col gap-1">
                                  <Input
                                    type="number"
                                    min="0"
                                    max={room.totalRooms}
                                    defaultValue={info.available}
                                    className="w-16 h-8 text-center mx-auto"
                                    id={`edit-${room.id}-${dateStr}`}
                                  />
                                  <div className="flex gap-1 justify-center">
                                    <Button 
                                      size="sm" 
                                      variant="ghost" 
                                      className="h-6 w-6 p-0"
                                      onClick={() => {
                                        const input = document.getElementById(`edit-${room.id}-${dateStr}`) as HTMLInputElement;
                                        handleUpdateRoomAvailability(room.id, dateStr, Number(input.value), info.blocked);
                                      }}
                                    >
                                      <Check className="w-3 h-3 text-green-600" />
                                    </Button>
                                    <Button 
                                      size="sm" 
                                      variant="ghost" 
                                      className="h-6 w-6 p-0"
                                      onClick={() => setEditingItem(null)}
                                    >
                                      <X className="w-3 h-3 text-red-600" />
                                    </Button>
                                  </div>
                                </div>
                              ) : (
                                <div 
                                  className="cursor-pointer"
                                  onClick={() => setEditingItem({ type: 'room', id: room.id, date: dateStr })}
                                >
                                  <Badge className={getAvailabilityColor(info.available, room.totalRooms)}>
                                    {info.available}/{room.totalRooms}
                                  </Badge>
                                  {info.blocked > 0 && (
                                    <p className="text-xs text-red-500 mt-1">{info.blocked} bloq.</p>
                                  )}
                                  {info.price && (
                                    <p className="text-xs text-gray-500 mt-1">{info.price.toLocaleString()} MZN</p>
                                  )}
                                </div>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="events">
          <Card>
            <CardHeader>
              <CardTitle>Disponibilidade de Espaços de Eventos</CardTitle>
              <CardDescription>Clique para alternar a disponibilidade de cada espaço</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium text-gray-600 min-w-[200px]">Espaço</th>
                      {weekDays.map((day) => (
                        <th key={day.toISOString()} className="text-center py-3 px-2 font-medium text-gray-600 min-w-[100px]">
                          <div className="flex flex-col">
                            <span className="text-xs uppercase">
                              {format(day, 'EEE', { locale: pt })}
                            </span>
                            <span className={`text-sm ${isSameDay(day, new Date()) ? 'text-purple-600 font-bold' : ''}`}>
                              {format(day, 'd')}
                            </span>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {eventSpaceAvailability.map((space) => (
                      <tr key={space.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <PartyPopper className="w-4 h-4 text-purple-600" />
                            <span className="font-medium text-gray-900">{space.name}</span>
                          </div>
                        </td>
                        {weekDays.map((day) => {
                          const dateStr = format(day, 'yyyy-MM-dd');
                          const info = getEventDateInfo(space, dateStr);
                          
                          return (
                            <td key={dateStr} className="py-3 px-2 text-center">
                              <div 
                                className="cursor-pointer"
                                onClick={() => handleToggleEventAvailability(space.id, dateStr)}
                              >
                                {info.available ? (
                                  <Badge className="bg-green-100 text-green-700 hover:bg-green-200">
                                    <Check className="w-3 h-3 mr-1" />
                                    Livre
                                  </Badge>
                                ) : (
                                  <div>
                                    <Badge className="bg-red-100 text-red-700 hover:bg-red-200">
                                      <X className="w-3 h-3 mr-1" />
                                      Ocupado
                                    </Badge>
                                    {info.bookedBy && (
                                      <p className="text-xs text-gray-500 mt-1 truncate max-w-[90px]" title={info.bookedBy}>
                                        {info.bookedBy}
                                      </p>
                                    )}
                                  </div>
                                )}
                                {info.price && (
                                  <p className="text-xs text-gray-500 mt-1">{info.price.toLocaleString()} MZN</p>
                                )}
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Legenda</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <Badge className="bg-green-100 text-green-800">Alta</Badge>
              <span className="text-sm text-gray-600">Mais de 70% disponível</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-yellow-100 text-yellow-800">Média</Badge>
              <span className="text-sm text-gray-600">30-70% disponível</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-orange-100 text-orange-800">Baixa</Badge>
              <span className="text-sm text-gray-600">Menos de 30% disponível</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-red-100 text-red-800">Esgotado</Badge>
              <span className="text-sm text-gray-600">Sem disponibilidade</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
