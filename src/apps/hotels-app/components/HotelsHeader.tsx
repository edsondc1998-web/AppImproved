import { Link, useLocation } from "wouter";
import { Button } from "@/shared/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator 
} from "@/shared/components/ui/dropdown-menu";
import { 
  Hotel, 
  BedDouble, 
  Calendar, 
  Tag, 
  Settings, 
  Menu, 
  Home,
  Users,
  LogOut,
  PartyPopper
} from "lucide-react";
import { useAuth } from "@/shared/hooks/useAuth";

export default function HotelsHeader() {
  const [location] = useLocation();
  const { user } = useAuth();

  const navItems = [
    { path: "/hotels", label: "Dashboard", icon: Home },
    { path: "/hotels/room-types", label: "Quartos", icon: BedDouble },
    { path: "/hotels/event-spaces", label: "Espaços", icon: PartyPopper },
    { path: "/hotels/availability", label: "Disponibilidade", icon: Calendar },
    { path: "/hotels/promotions", label: "Promoções", icon: Tag },
    { path: "/hotels/settings", label: "Configurações", icon: Settings },
  ];

  const isActive = (path: string) => {
    if (path === "/hotels") {
      return location === "/hotels";
    }
    return location.startsWith(path);
  };

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/hotels">
              <div className="flex items-center space-x-2 cursor-pointer">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                  <Hotel className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Hotels Management</h1>
                  <p className="text-xs text-gray-500">Link-A Moçambique</p>
                </div>
              </div>
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.path} href={item.path}>
                  <Button
                    variant={isActive(item.path) ? "default" : "ghost"}
                    size="sm"
                    className={isActive(item.path) 
                      ? "bg-emerald-600 hover:bg-emerald-700 text-white" 
                      : "text-gray-600 hover:text-gray-900"
                    }
                  >
                    <Icon className="w-4 h-4 mr-1.5" />
                    {item.label}
                  </Button>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center space-x-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Menu className="w-4 h-4 mr-2" />
                  Outras Apps
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link href="/" className="flex items-center cursor-pointer">
                    <Home className="w-4 h-4 mr-2" />
                    App Principal
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/drivers" className="flex items-center cursor-pointer">
                    <Users className="w-4 h-4 mr-2" />
                    App Motoristas
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {user && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                      <span className="text-emerald-700 font-medium text-sm">
                        {user.email?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <div className="px-3 py-2">
                    <p className="text-sm font-medium">{user.email}</p>
                    <p className="text-xs text-gray-500">Gestor de Hotel</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="cursor-pointer">
                    <Settings className="w-4 h-4 mr-2" />
                    Configurações
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer text-red-600">
                    <LogOut className="w-4 h-4 mr-2" />
                    Sair
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
