import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Textarea } from "@/shared/components/ui/textarea";
import { Switch } from "@/shared/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { 
  Settings, 
  Hotel, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  Clock,
  CreditCard,
  Bell,
  Save,
  Upload,
  Image
} from "lucide-react";
import { useToast } from "@/shared/hooks/use-toast";

interface HotelSettings {
  name: string;
  description: string;
  address: string;
  city: string;
  country: string;
  phone: string;
  email: string;
  website: string;
  checkInTime: string;
  checkOutTime: string;
  currency: string;
  taxRate: number;
  allowInstantBooking: boolean;
  requireDeposit: boolean;
  depositPercentage: number;
  sendConfirmationEmail: boolean;
  sendReminderEmail: boolean;
  reminderDaysBefore: number;
}

export default function SettingsPage() {
  const { toast } = useToast();

  const [settings, setSettings] = useState<HotelSettings>({
    name: "Hotel Marisol",
    description: "Um hotel boutique de luxo localizado no coração de Maputo, oferecendo conforto e hospitalidade moçambicana.",
    address: "Av. Julius Nyerere, 1234",
    city: "Maputo",
    country: "Moçambique",
    phone: "+258 84 123 4567",
    email: "reservas@hotelmarisol.co.mz",
    website: "www.hotelmarisol.co.mz",
    checkInTime: "14:00",
    checkOutTime: "11:00",
    currency: "MZN",
    taxRate: 17,
    allowInstantBooking: true,
    requireDeposit: true,
    depositPercentage: 30,
    sendConfirmationEmail: true,
    sendReminderEmail: true,
    reminderDaysBefore: 2
  });

  const handleSave = () => {
    toast({
      title: "Configurações guardadas",
      description: "As configurações do hotel foram atualizadas com sucesso."
    });
  };

  const handleInputChange = (field: keyof HotelSettings, value: string | number | boolean) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Configurações</h1>
          <p className="text-gray-600">Configure as informações e preferências do hotel</p>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={handleSave}>
          <Save className="w-4 h-4 mr-2" />
          Guardar Alterações
        </Button>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="general">Geral</TabsTrigger>
          <TabsTrigger value="booking">Reservas</TabsTrigger>
          <TabsTrigger value="payment">Pagamentos</TabsTrigger>
          <TabsTrigger value="notifications">Notificações</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Hotel className="w-5 h-5" />
                Informações do Hotel
              </CardTitle>
              <CardDescription>Dados básicos que aparecem para os clientes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6 p-4 bg-gray-50 rounded-lg">
                <div className="w-24 h-24 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <Hotel className="w-12 h-12 text-emerald-600" />
                </div>
                <div className="flex-1">
                  <Label className="text-sm font-medium">Logo do Hotel</Label>
                  <p className="text-sm text-gray-500 mb-2">Recomendado: 200x200px, PNG ou JPG</p>
                  <Button variant="outline" size="sm">
                    <Upload className="w-4 h-4 mr-2" />
                    Carregar Logo
                  </Button>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Nome do Hotel</Label>
                  <Input
                    id="name"
                    value={settings.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="description">Descrição</Label>
                  <Textarea
                    id="description"
                    rows={3}
                    value={settings.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                  />
                </div>
              </div>

              <div className="grid gap-4">
                <h3 className="font-medium flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Localização
                </h3>
                <div className="grid gap-2">
                  <Label htmlFor="address">Endereço</Label>
                  <Input
                    id="address"
                    value={settings.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="city">Cidade</Label>
                    <Input
                      id="city"
                      value={settings.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="country">País</Label>
                    <Input
                      id="country"
                      value={settings.country}
                      onChange={(e) => handleInputChange('country', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-4">
                <h3 className="font-medium flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Contactos
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="phone">Telefone</Label>
                    <Input
                      id="phone"
                      value={settings.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={settings.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="website">Website</Label>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-gray-400" />
                    <Input
                      id="website"
                      value={settings.website}
                      onChange={(e) => handleInputChange('website', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="booking">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Configurações de Reserva
              </CardTitle>
              <CardDescription>Defina as regras para check-in/out e reservas</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="checkInTime">Hora de Check-in</Label>
                  <Input
                    id="checkInTime"
                    type="time"
                    value={settings.checkInTime}
                    onChange={(e) => handleInputChange('checkInTime', e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="checkOutTime">Hora de Check-out</Label>
                  <Input
                    id="checkOutTime"
                    type="time"
                    value={settings.checkOutTime}
                    onChange={(e) => handleInputChange('checkOutTime', e.target.value)}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <Label className="font-medium">Reserva Instantânea</Label>
                  <p className="text-sm text-gray-500">Permitir que clientes reservem sem aprovação manual</p>
                </div>
                <Switch
                  checked={settings.allowInstantBooking}
                  onCheckedChange={(checked) => handleInputChange('allowInstantBooking', checked)}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payment">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Configurações de Pagamento
              </CardTitle>
              <CardDescription>Configure moeda, impostos e depósitos</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="currency">Moeda</Label>
                  <Input
                    id="currency"
                    value={settings.currency}
                    onChange={(e) => handleInputChange('currency', e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="taxRate">Taxa de Imposto (%)</Label>
                  <Input
                    id="taxRate"
                    type="number"
                    value={settings.taxRate}
                    onChange={(e) => handleInputChange('taxRate', Number(e.target.value))}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <Label className="font-medium">Exigir Depósito</Label>
                  <p className="text-sm text-gray-500">Cobrar depósito na confirmação da reserva</p>
                </div>
                <Switch
                  checked={settings.requireDeposit}
                  onCheckedChange={(checked) => handleInputChange('requireDeposit', checked)}
                />
              </div>

              {settings.requireDeposit && (
                <div className="grid gap-2">
                  <Label htmlFor="depositPercentage">Percentagem do Depósito (%)</Label>
                  <Input
                    id="depositPercentage"
                    type="number"
                    min="1"
                    max="100"
                    value={settings.depositPercentage}
                    onChange={(e) => handleInputChange('depositPercentage', Number(e.target.value))}
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Notificações
              </CardTitle>
              <CardDescription>Configure emails automáticos para clientes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <Label className="font-medium">Email de Confirmação</Label>
                  <p className="text-sm text-gray-500">Enviar email quando uma reserva for confirmada</p>
                </div>
                <Switch
                  checked={settings.sendConfirmationEmail}
                  onCheckedChange={(checked) => handleInputChange('sendConfirmationEmail', checked)}
                />
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <Label className="font-medium">Email de Lembrete</Label>
                  <p className="text-sm text-gray-500">Enviar lembrete antes do check-in</p>
                </div>
                <Switch
                  checked={settings.sendReminderEmail}
                  onCheckedChange={(checked) => handleInputChange('sendReminderEmail', checked)}
                />
              </div>

              {settings.sendReminderEmail && (
                <div className="grid gap-2">
                  <Label htmlFor="reminderDaysBefore">Enviar lembrete (dias antes)</Label>
                  <Input
                    id="reminderDaysBefore"
                    type="number"
                    min="1"
                    max="7"
                    value={settings.reminderDaysBefore}
                    onChange={(e) => handleInputChange('reminderDaysBefore', Number(e.target.value))}
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="mt-6 flex justify-end">
        <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={handleSave}>
          <Save className="w-4 h-4 mr-2" />
          Guardar Todas as Alterações
        </Button>
      </div>
    </div>
  );
}
