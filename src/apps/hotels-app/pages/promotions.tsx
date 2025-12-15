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
  Tag, 
  Plus, 
  Edit, 
  Trash2, 
  Calendar, 
  Percent,
  DollarSign,
  Save,
  X,
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { useToast } from "@/shared/hooks/use-toast";
import { format, parseISO, isBefore, isAfter } from 'date-fns';

interface Promotion {
  id: string;
  name: string;
  description: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  appliesTo: "rooms" | "events" | "all";
  startDate: string;
  endDate: string;
  minStay?: number;
  code?: string;
  usageLimit?: number;
  usageCount: number;
  isActive: boolean;
}

export default function PromotionsPage() {
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPromo, setEditingPromo] = useState<Promotion | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const [promotions, setPromotions] = useState<Promotion[]>([
    {
      id: "1",
      name: "Desconto de Inverno",
      description: "20% de desconto em todas as reservas de quartos durante o inverno.",
      discountType: "percentage",
      discountValue: 20,
      appliesTo: "rooms",
      startDate: "2024-06-01",
      endDate: "2024-08-31",
      minStay: 2,
      usageCount: 45,
      isActive: true
    },
    {
      id: "2",
      name: "Reserva Antecipada",
      description: "15% de desconto para reservas feitas com 30 dias de antecedência.",
      discountType: "percentage",
      discountValue: 15,
      appliesTo: "all",
      startDate: "2024-01-01",
      endDate: "2024-12-31",
      code: "EARLY15",
      usageLimit: 100,
      usageCount: 23,
      isActive: true
    },
    {
      id: "3",
      name: "Pacote Lua de Mel",
      description: "5000 MZN de desconto no pacote completo para casais.",
      discountType: "fixed",
      discountValue: 5000,
      appliesTo: "rooms",
      startDate: "2024-01-01",
      endDate: "2024-12-31",
      minStay: 3,
      code: "HONEYMOON",
      usageCount: 12,
      isActive: true
    },
    {
      id: "4",
      name: "Promoção Expirada",
      description: "Esta promoção já não está mais ativa.",
      discountType: "percentage",
      discountValue: 10,
      appliesTo: "events",
      startDate: "2023-01-01",
      endDate: "2023-12-31",
      usageCount: 89,
      isActive: false
    }
  ]);

  const [formData, setFormData] = useState<Partial<Promotion>>({
    name: "",
    description: "",
    discountType: "percentage",
    discountValue: 10,
    appliesTo: "all",
    startDate: "",
    endDate: "",
    isActive: true
  });

  const getPromoStatus = (promo: Promotion) => {
    const now = new Date();
    const start = parseISO(promo.startDate);
    const end = parseISO(promo.endDate);

    if (!promo.isActive) return { label: "Inativo", color: "bg-gray-100 text-gray-700" };
    if (isBefore(now, start)) return { label: "Agendado", color: "bg-blue-100 text-blue-700" };
    if (isAfter(now, end)) return { label: "Expirado", color: "bg-red-100 text-red-700" };
    return { label: "Ativo", color: "bg-green-100 text-green-700" };
  };

  const getAppliesToLabel = (appliesTo: string) => {
    switch (appliesTo) {
      case "rooms": return "Quartos";
      case "events": return "Eventos";
      case "all": return "Todos";
      default: return appliesTo;
    }
  };

  const handleOpenModal = (promo?: Promotion) => {
    if (promo) {
      setEditingPromo(promo);
      setFormData(promo);
    } else {
      setEditingPromo(null);
      setFormData({
        name: "",
        description: "",
        discountType: "percentage",
        discountValue: 10,
        appliesTo: "all",
        startDate: "",
        endDate: "",
        isActive: true
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingPromo(null);
    setFormData({});
  };

  const handleSave = () => {
    if (!formData.name || !formData.discountValue || !formData.startDate || !formData.endDate) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive"
      });
      return;
    }

    if (editingPromo) {
      setPromotions(prev => prev.map(promo => 
        promo.id === editingPromo.id 
          ? { ...promo, ...formData } as Promotion
          : promo
      ));
      toast({
        title: "Promoção atualizada",
        description: `${formData.name} foi atualizada com sucesso.`
      });
    } else {
      const newPromo: Promotion = {
        ...formData as Promotion,
        id: Date.now().toString(),
        usageCount: 0
      };
      setPromotions(prev => [...prev, newPromo]);
      toast({
        title: "Promoção criada",
        description: `${formData.name} foi criada com sucesso.`
      });
    }

    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    setPromotions(prev => prev.filter(promo => promo.id !== id));
    setDeleteConfirmId(null);
    toast({
      title: "Promoção removida",
      description: "A promoção foi removida com sucesso."
    });
  };

  const handleToggleActive = (id: string) => {
    setPromotions(prev => prev.map(promo => 
      promo.id === id ? { ...promo, isActive: !promo.isActive } : promo
    ));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Promoções</h1>
          <p className="text-gray-600">Gerencie descontos e ofertas especiais</p>
        </div>
        <Button 
          className="bg-amber-600 hover:bg-amber-700"
          onClick={() => handleOpenModal()}
        >
          <Plus className="w-4 h-4 mr-2" />
          Nova Promoção
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {promotions.map((promo) => {
          const status = getPromoStatus(promo);
          return (
            <Card key={promo.id} className={`relative ${!promo.isActive ? 'opacity-60' : ''}`}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                      <Tag className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{promo.name}</CardTitle>
                      <Badge className={status.color}>{status.label}</Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2">{promo.description}</p>

                <div className="flex items-center justify-between mb-4 p-3 bg-amber-50 rounded-lg">
                  <div className="flex items-center">
                    {promo.discountType === "percentage" ? (
                      <Percent className="w-5 h-5 text-amber-600 mr-2" />
                    ) : (
                      <DollarSign className="w-5 h-5 text-amber-600 mr-2" />
                    )}
                    <span className="text-2xl font-bold text-amber-700">
                      {promo.discountValue}
                      {promo.discountType === "percentage" ? "%" : " MZN"}
                    </span>
                  </div>
                  <Badge variant="outline">{getAppliesToLabel(promo.appliesTo)}</Badge>
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>
                      {format(parseISO(promo.startDate), 'dd/MM/yyyy')} - {format(parseISO(promo.endDate), 'dd/MM/yyyy')}
                    </span>
                  </div>
                  
                  {promo.code && (
                    <div className="flex items-center">
                      <Tag className="w-4 h-4 mr-2" />
                      <span>Código: <code className="bg-gray-100 px-2 py-0.5 rounded font-mono">{promo.code}</code></span>
                    </div>
                  )}

                  {promo.minStay && (
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      <span>Estadia mínima: {promo.minStay} noite{promo.minStay > 1 ? 's' : ''}</span>
                    </div>
                  )}

                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    <span>
                      {promo.usageCount} uso{promo.usageCount !== 1 ? 's' : ''}
                      {promo.usageLimit && ` de ${promo.usageLimit}`}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-4 border-t">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => handleOpenModal(promo)}
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    Editar
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleToggleActive(promo.id)}
                  >
                    <Switch 
                      checked={promo.isActive} 
                      onCheckedChange={() => handleToggleActive(promo.id)}
                    />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    onClick={() => setDeleteConfirmId(promo.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingPromo ? "Editar Promoção" : "Nova Promoção"}
            </DialogTitle>
            <DialogDescription>
              {editingPromo 
                ? "Atualize os detalhes da promoção."
                : "Configure uma nova promoção para seus clientes."
              }
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Nome da Promoção *</Label>
              <Input
                id="name"
                placeholder="Ex: Desconto de Verão"
                value={formData.name || ""}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description">Descrição</Label>
              <Textarea
                id="description"
                placeholder="Descreva a promoção..."
                value={formData.description || ""}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows={2}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="discountType">Tipo de Desconto</Label>
                <Select
                  value={formData.discountType || "percentage"}
                  onValueChange={(value) => setFormData(prev => ({ 
                    ...prev, 
                    discountType: value as "percentage" | "fixed" 
                  }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percentage">Percentagem (%)</SelectItem>
                    <SelectItem value="fixed">Valor Fixo (MZN)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="discountValue">Valor do Desconto *</Label>
                <Input
                  id="discountValue"
                  type="number"
                  placeholder={formData.discountType === "percentage" ? "20" : "5000"}
                  value={formData.discountValue || ""}
                  onChange={(e) => setFormData(prev => ({ ...prev, discountValue: Number(e.target.value) }))}
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="appliesTo">Aplica-se a</Label>
              <Select
                value={formData.appliesTo || "all"}
                onValueChange={(value) => setFormData(prev => ({ 
                  ...prev, 
                  appliesTo: value as "rooms" | "events" | "all" 
                }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos (Quartos e Eventos)</SelectItem>
                  <SelectItem value="rooms">Apenas Quartos</SelectItem>
                  <SelectItem value="events">Apenas Eventos</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="startDate">Data de Início *</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.startDate || ""}
                  onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="endDate">Data de Fim *</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={formData.endDate || ""}
                  onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="code">Código Promocional</Label>
                <Input
                  id="code"
                  placeholder="Ex: VERAO20"
                  value={formData.code || ""}
                  onChange={(e) => setFormData(prev => ({ ...prev, code: e.target.value.toUpperCase() }))}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="minStay">Estadia Mínima (noites)</Label>
                <Input
                  id="minStay"
                  type="number"
                  min="1"
                  placeholder="2"
                  value={formData.minStay || ""}
                  onChange={(e) => setFormData(prev => ({ ...prev, minStay: Number(e.target.value) || undefined }))}
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="usageLimit">Limite de Uso (opcional)</Label>
              <Input
                id="usageLimit"
                type="number"
                min="1"
                placeholder="100"
                value={formData.usageLimit || ""}
                onChange={(e) => setFormData(prev => ({ ...prev, usageLimit: Number(e.target.value) || undefined }))}
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <Label htmlFor="isActive" className="font-medium">Promoção Ativa</Label>
                <p className="text-sm text-gray-500">Disponível para uso</p>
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
            <Button className="bg-amber-600 hover:bg-amber-700" onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              {editingPromo ? "Guardar" : "Criar Promoção"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!deleteConfirmId} onOpenChange={() => setDeleteConfirmId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar Eliminação</DialogTitle>
            <DialogDescription>
              Tem certeza que deseja eliminar esta promoção? Esta ação não pode ser desfeita.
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
