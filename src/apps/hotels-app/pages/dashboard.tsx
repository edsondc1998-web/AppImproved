import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import { Badge } from "@/shared/components/ui/badge";
import { 
  BedDouble, 
  PartyPopper, 
  Calendar, 
  TrendingUp, 
  DollarSign,
  Users,
  Star,
  ArrowRight,
  Eye,
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react";

interface DashboardStats {
  totalRooms: number;
  occupiedRooms: number;
  totalEventSpaces: number;
  bookedEventSpaces: number;
  todayRevenue: number;
  monthRevenue: number;
  pendingBookings: number;
  averageRating: number;
}

interface RecentBooking {
  id: string;
  guestName: string;
  type: "room" | "event";
  itemName: string;
  checkIn: string;
  checkOut: string;
  status: "confirmed" | "pending" | "cancelled";
  amount: number;
}

export default function Dashboard() {
  const [stats] = useState<DashboardStats>({
    totalRooms: 24,
    occupiedRooms: 18,
    totalEventSpaces: 5,
    bookedEventSpaces: 2,
    todayRevenue: 45000,
    monthRevenue: 1250000,
    pendingBookings: 3,
    averageRating: 4.7
  });

  const [recentBookings] = useState<RecentBooking[]>([
    {
      id: "B001",
      guestName: "Maria Santos",
      type: "room",
      itemName: "Suite Executiva",
      checkIn: "2024-01-15",
      checkOut: "2024-01-18",
      status: "confirmed",
      amount: 15000
    },
    {
      id: "B002",
      guestName: "Empresa ABC Lda",
      type: "event",
      itemName: "Salão de Conferências",
      checkIn: "2024-01-20",
      checkOut: "2024-01-20",
      status: "pending",
      amount: 25000
    },
    {
      id: "B003",
      guestName: "João Maculuve",
      type: "room",
      itemName: "Quarto Standard",
      checkIn: "2024-01-16",
      checkOut: "2024-01-17",
      status: "confirmed",
      amount: 5500
    }
  ]);

  const occupancyRate = Math.round((stats.occupiedRooms / stats.totalRooms) * 100);
  const eventBookingRate = Math.round((stats.bookedEventSpaces / stats.totalEventSpaces) * 100);

  const getStatusBadge = (status: RecentBooking["status"]) => {
    switch (status) {
      case "confirmed":
        return <Badge className="bg-green-100 text-green-700">Confirmado</Badge>;
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-700">Pendente</Badge>;
      case "cancelled":
        return <Badge className="bg-red-100 text-red-700">Cancelado</Badge>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Bem-vindo ao painel de gestão do seu hotel</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="border-l-4 border-l-emerald-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Taxa de Ocupação</p>
                <p className="text-3xl font-bold text-gray-900">{occupancyRate}%</p>
                <p className="text-xs text-gray-500 mt-1">
                  {stats.occupiedRooms} de {stats.totalRooms} quartos
                </p>
              </div>
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                <BedDouble className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Espaços de Eventos</p>
                <p className="text-3xl font-bold text-gray-900">{eventBookingRate}%</p>
                <p className="text-xs text-gray-500 mt-1">
                  {stats.bookedEventSpaces} de {stats.totalEventSpaces} reservados
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <PartyPopper className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Receita Hoje</p>
                <p className="text-3xl font-bold text-gray-900">
                  {stats.todayRevenue.toLocaleString('pt-MZ')} <span className="text-lg">MZN</span>
                </p>
                <p className="text-xs text-green-600 mt-1 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +12% vs ontem
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Reservas Pendentes</p>
                <p className="text-3xl font-bold text-gray-900">{stats.pendingBookings}</p>
                <p className="text-xs text-gray-500 mt-1">
                  Requerem atenção
                </p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Reservas Recentes</CardTitle>
              <CardDescription>Últimas reservas recebidas</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <Eye className="w-4 h-4 mr-2" />
              Ver Todas
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      booking.type === "room" ? "bg-emerald-100" : "bg-purple-100"
                    }`}>
                      {booking.type === "room" ? (
                        <BedDouble className={`w-5 h-5 text-emerald-600`} />
                      ) : (
                        <PartyPopper className={`w-5 h-5 text-purple-600`} />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{booking.guestName}</p>
                      <p className="text-sm text-gray-500">{booking.itemName}</p>
                      <p className="text-xs text-gray-400">
                        {booking.checkIn} - {booking.checkOut}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">
                      {booking.amount.toLocaleString('pt-MZ')} MZN
                    </p>
                    {getStatusBadge(booking.status)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ações Rápidas</CardTitle>
            <CardDescription>Gerencie seu hotel</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/hotels/room-types">
              <Button className="w-full justify-start bg-emerald-600 hover:bg-emerald-700">
                <BedDouble className="w-4 h-4 mr-2" />
                Gerir Tipos de Quarto
                <ArrowRight className="w-4 h-4 ml-auto" />
              </Button>
            </Link>
            <Link href="/hotels/event-spaces">
              <Button className="w-full justify-start" variant="outline">
                <PartyPopper className="w-4 h-4 mr-2" />
                Gerir Espaços de Eventos
                <ArrowRight className="w-4 h-4 ml-auto" />
              </Button>
            </Link>
            <Link href="/hotels/availability">
              <Button className="w-full justify-start" variant="outline">
                <Calendar className="w-4 h-4 mr-2" />
                Ver Disponibilidade
                <ArrowRight className="w-4 h-4 ml-auto" />
              </Button>
            </Link>
            <Link href="/hotels/promotions">
              <Button className="w-full justify-start" variant="outline">
                <TrendingUp className="w-4 h-4 mr-2" />
                Criar Promoção
                <ArrowRight className="w-4 h-4 ml-auto" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Star className="w-5 h-5 mr-2 text-yellow-500" />
              Avaliação do Hotel
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4">
              <div className="text-5xl font-bold text-gray-900">{stats.averageRating}</div>
              <div>
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-5 h-5 ${
                        star <= Math.floor(stats.averageRating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-500 mt-1">Baseado em 156 avaliações</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="w-5 h-5 mr-2 text-blue-500" />
              Receita Mensal
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4">
              <div className="text-3xl font-bold text-gray-900">
                {stats.monthRevenue.toLocaleString('pt-MZ')} <span className="text-lg">MZN</span>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
              <span className="text-green-600">Meta de 90% atingida</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
