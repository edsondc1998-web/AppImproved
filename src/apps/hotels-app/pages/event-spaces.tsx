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
import { Checkbox } from "@/shared/components/ui/checkbox";
import { 
  PartyPopper, 
  Plus, 
  Edit, 
  Trash2, 
  Users, 
  DollarSign,
  Presentation,
  Music,
  Utensils,
  Wifi,
  Monitor,
  Mic,
  Eye,
  EyeOff,
  Save,
  X,
  Building2,
  Sparkles
} from "lucide-react";
import { useToast } from "@/shared/hooks/use-toast";

interface EventSpace {
  id: string;
  name: string;
  description: string;
  pricePerHour: number;
  pricePerDay: number;
  maxCapacity: number;
  minCapacity: number;
  spaceType: string;
  eventTypes: string[];
  amenities: string[];
  isActive: boolean;
  images: string[];
  area: number;
}

const eventTypeOptions = [
  { id: "wedding", label: "Casamentos", icon: Sparkles },
  { id: "conference", label: "Conferências", icon: Presentation },
  { id: "business", label: "Reuniões de Negócios", icon: Building2 },
  { id: "fair", label: "Feiras e Exposições", icon: Building2 },
  { id: "party", label: "Festas", icon: PartyPopper },
  { id: "show", label: "Shows e Concertos", icon: Music },
  { id: "dinner", label: "Jantares/Banquetes", icon: Utensils },
];

const spaceAmenities = [
  { id: "wifi", label: "Wi-Fi", icon: Wifi },
  { id: "projector", label: "Projetor", icon: Monitor },
  { id: "sound", label: "Sistema de Som", icon: Music },
  { id: "mic", label: "Microfones", icon: Mic },
  { id: "catering", label: "Serviço de Catering", icon: Utensils },
  { id: "stage", label: "Palco", icon: Presentation },
];

export default function EventSpacesPage() {
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSpace, setEditingSpace] = useState<EventSpace | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const [eventSpaces, setEventSpaces] = useState<EventSpace[]>([
    {
      id: "1",
      name: "Salão de Conferências Principal",
      description: "Espaço amplo e moderno para grandes conferências e eventos corporativos.",
      pricePerHour: 5000,
      pricePerDay: 35000,
      maxCapacity: 200,
      minCapacity: 50,
      spaceType: "conference",
      eventTypes: ["conference", "business", "fair"],
      amenities: ["wifi", "projector", "sound", "mic"],
      isActive: true,
      images: [],
      area: 300
    },
    {
      id: "2",
      name: "Salão de Festas Diamante",
      description: "Elegante salão decorado para casamentos, festas e eventos sociais.",
      pricePerHour: 8000,
      pricePerDay: 55000,
      maxCapacity: 150,
      minCapacity: 30,
      spaceType: "ballroom",
      eventTypes: ["wedding", "party", "dinner"],
      amenities: ["wifi", "sound", "catering", "stage"],
      isActive: true,
      images: [],
      area: 250
    },
    {
      id: "3",
      name: "Sala de Reuniões Executiva",
      description: "Sala intimista para reuniões de negócios e pequenas apresentações.",
      pricePerHour: 2000,
      pricePerDay: 12000,
      maxCapacity: 20,
      minCapacity: 5,
      spaceType: "meeting",
      eventTypes: ["business"],
      amenities: ["wifi", "projector", "mic"],
      isActive: true,
      images: [],
      area: 50
    },
    {
      id: "4",
      name: "Jardim de Eventos",
      description: "Espaço ao ar livre perfeito para casamentos e eventos sob as estrelas.",
      pricePerHour: 6000,
      pricePerDay: 40000,
      maxCapacity: 300,
      minCapacity: 50,
      spaceType: "outdoor",
      eventTypes: ["wedding", "party", "show"],
      amenities: ["sound", "stage"],
      isActive: true,
      images: [],
      area: 500
    }
  ]);

  const [formData, setFormData] = useState<Partial<EventSpace>>({
    name: "",
    description: "",
    pricePerHour: 0,
    pricePerDay: 0,
    maxCapacity: 50,
    minCapacity: 10,
    spaceType: "conference",
    eventTypes: [],
    amenities: [],
    isActive: true,
    area: 100
  });

  const handleOpenModal = (space?: EventSpace) => {
    if (space) {
      setEditingSpace(space);
      setFormData(space);
    } else {
      setEditingSpace(null);
      setFormData({
        name: "",
        description: "",
        pricePerHour: 0,
        pricePerDay: 0,
        maxCapacity: 50,
        minCapacity: 10,
        spaceType: "conference",
        eventTypes: [],
        amenities: [],
        isActive: true,
        area: 100
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingSpace(null);
    setFormData({});
  };

  const handleSave = () => {
    if (!formData.name || !formData.pricePerHour) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha o nome e preço por hora.",
        variant: "destructive"
      });
      return;
    }

    if (editingSpace) {
      setEventSpaces(prev => prev.map(space => 
        space.id === editingSpace.id 
          ? { ...space, ...formData } as EventSpace
          : space
      ));
      toast({
        title: "Espaço atualizado",
        description: `${formData.name} foi atualizado com sucesso.`
      });
    } else {
      const newSpace: EventSpace = {
        ...formData as EventSpace,
        id: Date.now().toString(),
        images: []
      };
      setEventSpaces(prev => [...prev, newSpace]);
      toast({
        title: "Espaço criado",
        description: `${formData.name} foi adicionado com sucesso.`
      });
    }

    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    setEventSpaces(prev => prev.filter(space => space.id !== id));
    setDeleteConfirmId(null);
    toast({
      title: "Espaço removido",
      description: "O espaço de eventos foi removido com sucesso."
    });
  };

  const handleToggleActive = (id: string) => {
    setEventSpaces(prev => prev.map(space => 
      space.id === id ? { ...space, isActive: !space.isActive } : space
    ));
  };

  const handleEventTypeToggle = (typeId: string) => {
    setFormData(prev => {
      const currentTypes = prev.eventTypes || [];
      const newTypes = currentTypes.includes(typeId)
        ? currentTypes.filter(t => t !== typeId)
        : [...currentTypes, typeId];
      return { ...prev, eventTypes: newTypes };
    });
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

  const getSpaceTypeLabel = (type: string) => {
    switch (type) {
      case "conference": return "Sala de Conferências";
      case "ballroom": return "Salão de Festas";
      case "meeting": return "Sala de Reuniões";
      case "outdoor": return "Espaço ao Ar Livre";
      case "theater": return "Teatro/Auditório";
      default: return type;
    }
  };

  const getSpaceTypeColor = (type: string) => {
    switch (type) {
      case "conference": return "bg-blue-100 text-blue-700";
      case "ballroom": return "bg-purple-100 text-purple-700";
      case "meeting": return "bg-green-100 text-green-700";
      case "outdoor": return "bg-amber-100 text-amber-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Espaços para Eventos</h1>
          <p className="text-gray-600">Gerencie os espaços de eventos do seu hotel</p>
        </div>
        <Button 
          className="bg-purple-600 hover:bg-purple-700"
          onClick={() => handleOpenModal()}
        >
          <Plus className="w-4 h-4 mr-2" />
          Novo Espaço
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {eventSpaces.map((space) => (
          <Card key={space.id} className={`relative overflow-hidden ${!space.isActive ? 'opacity-60' : ''}`}>
            <div className="h-48 bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center relative">
              <PartyPopper className="w-20 h-20 text-purple-600" />
              <div className="absolute top-3 left-3">
                <Badge className={getSpaceTypeColor(space.spaceType)}>
                  {getSpaceTypeLabel(space.spaceType)}
                </Badge>
              </div>
              <div className="absolute top-3 right-3 flex gap-2">
                {!space.isActive && (
                  <Badge variant="secondary" className="bg-gray-200">Inativo</Badge>
                )}
              </div>
            </div>

            <CardContent className="pt-4">
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-gray-900">{space.name}</h3>
                <p className="text-sm text-gray-500 mt-1 line-clamp-2">{space.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-500">Por Hora</p>
                  <p className="text-xl font-bold text-purple-600">
                    {space.pricePerHour.toLocaleString('pt-MZ')} MZN
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Por Dia</p>
                  <p className="text-xl font-bold text-gray-700">
                    {space.pricePerDay.toLocaleString('pt-MZ')} MZN
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-1" />
                  <span>{space.minCapacity}-{space.maxCapacity} pessoas</span>
                </div>
                <div className="flex items-center">
                  <Building2 className="w-4 h-4 mr-1" />
                  <span>{space.area} m²</span>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-xs text-gray-500 mb-2">Ideal para:</p>
                <div className="flex flex-wrap gap-1">
                  {space.eventTypes.map((typeId) => {
                    const eventType = eventTypeOptions.find(t => t.id === typeId);
                    if (!eventType) return null;
                    return (
                      <Badge key={typeId} variant="outline" className="text-xs">
                        {eventType.label}
                      </Badge>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {space.amenities.slice(0, 4).map((amenityId) => {
                  const amenity = spaceAmenities.find(a => a.id === amenityId);
                  if (!amenity) return null;
                  const Icon = amenity.icon;
                  return (
                    <div key={amenityId} className="flex items-center text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      <Icon className="w-3 h-3 mr-1" />
                      {amenity.label}
                    </div>
                  );
                })}
                {space.amenities.length > 4 && (
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    +{space.amenities.length - 4}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 pt-4 border-t">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  onClick={() => handleOpenModal(space)}
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Editar
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleToggleActive(space.id)}
                >
                  {space.isActive ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  onClick={() => setDeleteConfirmId(space.id)}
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
              {editingSpace ? "Editar Espaço de Eventos" : "Novo Espaço de Eventos"}
            </DialogTitle>
            <DialogDescription>
              {editingSpace 
                ? "Atualize as informações do espaço de eventos."
                : "Preencha as informações para criar um novo espaço."
              }
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-6 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Nome do Espaço *</Label>
              <Input
                id="name"
                placeholder="Ex: Salão de Conferências"
                value={formData.name || ""}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description">Descrição</Label>
              <Textarea
                id="description"
                placeholder="Descreva o espaço de eventos..."
                value={formData.description || ""}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="pricePerHour">Preço por Hora (MZN) *</Label>
                <Input
                  id="pricePerHour"
                  type="number"
                  placeholder="5000"
                  value={formData.pricePerHour || ""}
                  onChange={(e) => setFormData(prev => ({ ...prev, pricePerHour: Number(e.target.value) }))}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="pricePerDay">Preço por Dia (MZN)</Label>
                <Input
                  id="pricePerDay"
                  type="number"
                  placeholder="35000"
                  value={formData.pricePerDay || ""}
                  onChange={(e) => setFormData(prev => ({ ...prev, pricePerDay: Number(e.target.value) }))}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="minCapacity">Capacidade Mínima</Label>
                <Input
                  id="minCapacity"
                  type="number"
                  min="1"
                  value={formData.minCapacity || 10}
                  onChange={(e) => setFormData(prev => ({ ...prev, minCapacity: Number(e.target.value) }))}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="maxCapacity">Capacidade Máxima</Label>
                <Input
                  id="maxCapacity"
                  type="number"
                  min="1"
                  value={formData.maxCapacity || 50}
                  onChange={(e) => setFormData(prev => ({ ...prev, maxCapacity: Number(e.target.value) }))}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="area">Área (m²)</Label>
                <Input
                  id="area"
                  type="number"
                  min="1"
                  value={formData.area || 100}
                  onChange={(e) => setFormData(prev => ({ ...prev, area: Number(e.target.value) }))}
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="spaceType">Tipo de Espaço</Label>
              <Select
                value={formData.spaceType || "conference"}
                onValueChange={(value) => setFormData(prev => ({ ...prev, spaceType: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="conference">Sala de Conferências</SelectItem>
                  <SelectItem value="ballroom">Salão de Festas</SelectItem>
                  <SelectItem value="meeting">Sala de Reuniões</SelectItem>
                  <SelectItem value="outdoor">Espaço ao Ar Livre</SelectItem>
                  <SelectItem value="theater">Teatro/Auditório</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label>Tipos de Eventos Suportados</Label>
              <div className="grid grid-cols-2 gap-3">
                {eventTypeOptions.map((eventType) => {
                  const Icon = eventType.icon;
                  const isSelected = formData.eventTypes?.includes(eventType.id);
                  return (
                    <div
                      key={eventType.id}
                      onClick={() => handleEventTypeToggle(eventType.id)}
                      className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${
                        isSelected 
                          ? 'bg-purple-50 border-purple-500' 
                          : 'hover:bg-gray-50 border-gray-200'
                      }`}
                    >
                      <Icon className={`w-5 h-5 mr-2 ${isSelected ? 'text-purple-600' : 'text-gray-500'}`} />
                      <span className={`text-sm ${isSelected ? 'text-purple-700 font-medium' : 'text-gray-700'}`}>
                        {eventType.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-2">
              <Label>Comodidades</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {spaceAmenities.map((amenity) => {
                  const Icon = amenity.icon;
                  const isSelected = formData.amenities?.includes(amenity.id);
                  return (
                    <div
                      key={amenity.id}
                      onClick={() => handleAmenityToggle(amenity.id)}
                      className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${
                        isSelected 
                          ? 'bg-purple-50 border-purple-500' 
                          : 'hover:bg-gray-50 border-gray-200'
                      }`}
                    >
                      <Icon className={`w-5 h-5 mr-2 ${isSelected ? 'text-purple-600' : 'text-gray-500'}`} />
                      <span className={`text-sm ${isSelected ? 'text-purple-700 font-medium' : 'text-gray-700'}`}>
                        {amenity.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <Label htmlFor="isActive" className="font-medium">Status do Espaço</Label>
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
            <Button className="bg-purple-600 hover:bg-purple-700" onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              {editingSpace ? "Guardar Alterações" : "Criar Espaço"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!deleteConfirmId} onOpenChange={() => setDeleteConfirmId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar Eliminação</DialogTitle>
            <DialogDescription>
              Tem certeza que deseja eliminar este espaço de eventos? Esta ação não pode ser desfeita.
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
