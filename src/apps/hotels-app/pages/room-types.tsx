import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import { Badge } from "@/shared/components/ui/badge";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Textarea } from "@/shared/components/ui/textarea";
import { Switch } from "@/shared/components/ui/switch";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from "@/shared/components/ui/dialog";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/shared/components/ui/select";
import { 
  BedDouble, 
  Plus, 
  Edit, 
  Trash2, 
  Users, 
  DollarSign,
  Image,
  Wifi,
  AirVent,
  Tv,
  Bath,
  Coffee,
  Eye,
  EyeOff,
  Save,
  X
} from "lucide-react";
import { useToast } from "@/shared/hooks/use-toast";

interface RoomType {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  weekendPrice: number;
  maxOccupancy: number;
  bedType: string;
  amenities: string[];
  totalRooms: number;
  availableRooms: number;
  isActive: boolean;
  images: string[];
}

const defaultAmenities = [
  { id: "wifi", label: "Wi-Fi", icon: Wifi },
  { id: "ac", label: "Ar Condicionado", icon: AirVent },
  { id: "tv", label: "TV", icon: Tv },
  { id: "bath", label: "Casa de Banho Privada", icon: Bath },
  { id: "coffee", label: "Café/Chá", icon: Coffee },
];

export default function RoomTypesPage() {
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<RoomType | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const [roomTypes, setRoomTypes] = useState<RoomType[]>([
    {
      id: "1",
      name: "Quarto Standard",
      description: "Quarto confortável com todas as comodidades básicas para uma estadia agradável.",
      basePrice: 5500,
      weekendPrice: 6500,
      maxOccupancy: 2,
      bedType: "double",
      amenities: ["wifi", "ac", "tv", "bath"],
      totalRooms: 10,
      availableRooms: 7,
      isActive: true,
      images: []
    },
    {
      id: "2",
      name: "Suite Executiva",
      description: "Suite espaçosa com área de trabalho, ideal para viajantes de negócios.",
      basePrice: 12000,
      weekendPrice: 14000,
      maxOccupancy: 2,
      bedType: "king",
      amenities: ["wifi", "ac", "tv", "bath", "coffee"],
      totalRooms: 8,
      availableRooms: 5,
      isActive: true,
      images: []
    },
    {
      id: "3",
      name: "Quarto Familiar",
      description: "Quarto amplo para famílias, com camas adicionais e espaço para crianças.",
      basePrice: 9000,
      weekendPrice: 11000,
      maxOccupancy: 4,
      bedType: "twin",
      amenities: ["wifi", "ac", "tv", "bath"],
      totalRooms: 6,
      availableRooms: 3,
      isActive: true,
      images: []
    }
  ]);

  const [formData, setFormData] = useState<Partial<RoomType>>({
    name: "",
    description: "",
    basePrice: 0,
    weekendPrice: 0,
    maxOccupancy: 2,
    bedType: "double",
    amenities: [],
    totalRooms: 1,
    isActive: true
  });

  const handleOpenModal = (room?: RoomType) => {
    if (room) {
      setEditingRoom(room);
      setFormData(room);
    } else {
      setEditingRoom(null);
      setFormData({
        name: "",
        description: "",
        basePrice: 0,
        weekendPrice: 0,
        maxOccupancy: 2,
        bedType: "double",
        amenities: [],
        totalRooms: 1,
        isActive: true
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingRoom(null);
    setFormData({});
  };

  const handleSave = () => {
    if (!formData.name || !formData.basePrice) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha o nome e preço base.",
        variant: "destructive"
      });
      return;
    }

    if (editingRoom) {
      setRoomTypes(prev => prev.map(room => 
        room.id === editingRoom.id 
          ? { ...room, ...formData } as RoomType
          : room
      ));
      toast({
        title: "Tipo de quarto atualizado",
        description: `${formData.name} foi atualizado com sucesso.`
      });
    } else {
      const newRoom: RoomType = {
        ...formData as RoomType,
        id: Date.now().toString(),
        availableRooms: formData.totalRooms || 1,
        images: []
      };
      setRoomTypes(prev => [...prev, newRoom]);
      toast({
        title: "Tipo de quarto criado",
        description: `${formData.name} foi adicionado com sucesso.`
      });
    }

    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    setRoomTypes(prev => prev.filter(room => room.id !== id));
    setDeleteConfirmId(null);
    toast({
      title: "Tipo de quarto removido",
      description: "O tipo de quarto foi removido com sucesso."
    });
  };

  const handleToggleActive = (id: string) => {
    setRoomTypes(prev => prev.map(room => 
      room.id === id ? { ...room, isActive: !room.isActive } : room
    ));
  };

  const handleAmenityToggle = (amenityId: string) => {
    setFormData(prev => {
      const currentAmenities = prev.amenities || [];
      const newAmenities = currentAmenities.includes(amenityId)
        ? currentAmenities.filter(a => a !== amenityId)
        : [...currentAmenities, amenityId];
      return { ...prev, amenities: newAmenities };
    });
  };

  const getBedTypeLabel = (type: string) => {
    switch (type) {
      case "single": return "Solteiro";
      case "double": return "Casal";
      case "twin": return "Duas Camas";
      case "king": return "King Size";
      case "queen": return "Queen Size";
      default: return type;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Tipos de Quarto</h1>
          <p className="text-gray-600">Gerencie os tipos de quarto do seu hotel</p>
        </div>
        <Button 
          className="bg-emerald-600 hover:bg-emerald-700"
          onClick={() => handleOpenModal()}
        >
          <Plus className="w-4 h-4 mr-2" />
          Novo Tipo de Quarto
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roomTypes.map((room) => (
          <Card key={room.id} className={`relative overflow-hidden ${!room.isActive ? 'opacity-60' : ''}`}>
            <div className="h-40 bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center">
              <BedDouble className="w-16 h-16 text-emerald-600" />
            </div>
            
            <div className="absolute top-3 right-3 flex gap-2">
              {!room.isActive && (
                <Badge variant="secondary" className="bg-gray-200">Inativo</Badge>
              )}
              <Badge className={room.availableRooms > 0 ? "bg-green-500" : "bg-red-500"}>
                {room.availableRooms} disponíveis
              </Badge>
            </div>

            <CardContent className="pt-4">
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-gray-900">{room.name}</h3>
                <p className="text-sm text-gray-500 mt-1 line-clamp-2">{room.description}</p>
              </div>

              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-500">A partir de</p>
                  <p className="text-2xl font-bold text-emerald-600">
                    {room.basePrice.toLocaleString('pt-MZ')} <span className="text-sm font-normal">MZN/noite</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Fim de semana</p>
                  <p className="text-lg font-semibold text-gray-700">
                    {room.weekendPrice.toLocaleString('pt-MZ')} MZN
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-1" />
                  <span>Até {room.maxOccupancy} pessoas</span>
                </div>
                <div className="flex items-center">
                  <BedDouble className="w-4 h-4 mr-1" />
                  <span>{getBedTypeLabel(room.bedType)}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {room.amenities.slice(0, 4).map((amenityId) => {
                  const amenity = defaultAmenities.find(a => a.id === amenityId);
                  if (!amenity) return null;
                  const Icon = amenity.icon;
                  return (
                    <div key={amenityId} className="flex items-center text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      <Icon className="w-3 h-3 mr-1" />
                      {amenity.label}
                    </div>
                  );
                })}
                {room.amenities.length > 4 && (
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    +{room.amenities.length - 4}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 pt-4 border-t">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  onClick={() => handleOpenModal(room)}
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Editar
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleToggleActive(room.id)}
                >
                  {room.isActive ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  onClick={() => setDeleteConfirmId(room.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingRoom ? "Editar Tipo de Quarto" : "Novo Tipo de Quarto"}
            </DialogTitle>
            <DialogDescription>
              {editingRoom 
                ? "Atualize as informações do tipo de quarto."
                : "Preencha as informações para criar um novo tipo de quarto."
              }
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-6 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Nome do Tipo de Quarto *</Label>
              <Input
                id="name"
                placeholder="Ex: Suite Presidencial"
                value={formData.name || ""}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description">Descrição</Label>
              <Textarea
                id="description"
                placeholder="Descreva o tipo de quarto..."
                value={formData.description || ""}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="basePrice">Preço Base (MZN/noite) *</Label>
                <Input
                  id="basePrice"
                  type="number"
                  placeholder="5000"
                  value={formData.basePrice || ""}
                  onChange={(e) => setFormData(prev => ({ ...prev, basePrice: Number(e.target.value) }))}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="weekendPrice">Preço Fim de Semana (MZN)</Label>
                <Input
                  id="weekendPrice"
                  type="number"
                  placeholder="6000"
                  value={formData.weekendPrice || ""}
                  onChange={(e) => setFormData(prev => ({ ...prev, weekendPrice: Number(e.target.value) }))}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="maxOccupancy">Ocupação Máxima</Label>
                <Select
                  value={formData.maxOccupancy?.toString() || "2"}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, maxOccupancy: Number(value) }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6].map(n => (
                      <SelectItem key={n} value={n.toString()}>{n} pessoa{n > 1 ? 's' : ''}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="bedType">Tipo de Cama</Label>
                <Select
                  value={formData.bedType || "double"}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, bedType: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="single">Solteiro</SelectItem>
                    <SelectItem value="double">Casal</SelectItem>
                    <SelectItem value="twin">Duas Camas</SelectItem>
                    <SelectItem value="queen">Queen Size</SelectItem>
                    <SelectItem value="king">King Size</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="totalRooms">Total de Quartos</Label>
                <Input
                  id="totalRooms"
                  type="number"
                  min="1"
                  value={formData.totalRooms || 1}
                  onChange={(e) => setFormData(prev => ({ ...prev, totalRooms: Number(e.target.value) }))}
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label>Comodidades</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {defaultAmenities.map((amenity) => {
                  const Icon = amenity.icon;
                  const isSelected = formData.amenities?.includes(amenity.id);
                  return (
                    <div
                      key={amenity.id}
                      onClick={() => handleAmenityToggle(amenity.id)}
                      className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${
                        isSelected 
                          ? 'bg-emerald-50 border-emerald-500' 
                          : 'hover:bg-gray-50 border-gray-200'
                      }`}
                    >
                      <Icon className={`w-5 h-5 mr-2 ${isSelected ? 'text-emerald-600' : 'text-gray-500'}`} />
                      <span className={`text-sm ${isSelected ? 'text-emerald-700 font-medium' : 'text-gray-700'}`}>
                        {amenity.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <Label htmlFor="isActive" className="font-medium">Status do Tipo de Quarto</Label>
                <p className="text-sm text-gray-500">Ativo e disponível para reservas</p>
              </div>
              <Switch
                id="isActive"
                checked={formData.isActive !== false}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isActive: checked }))}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={handleCloseModal}>
              <X className="w-4 h-4 mr-2" />
              Cancelar
            </Button>
            <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              {editingRoom ? "Guardar Alterações" : "Criar Tipo de Quarto"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!deleteConfirmId} onOpenChange={() => setDeleteConfirmId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar Eliminação</DialogTitle>
            <DialogDescription>
              Tem certeza que deseja eliminar este tipo de quarto? Esta ação não pode ser desfeita.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirmId(null)}>
              Cancelar
            </Button>
            <Button 
              variant="destructive" 
              onClick={() => deleteConfirmId && handleDelete(deleteConfirmId)}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
