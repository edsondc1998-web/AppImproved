import { Link, useLocation } from "wouter";
import { Home, BedDouble, PartyPopper, Calendar, Tag, Settings } from "lucide-react";

export default function HotelsMobileNav() {
  const [location] = useLocation();

  const navItems = [
    { path: "/hotels", label: "Home", icon: Home },
    { path: "/hotels/room-types", label: "Quartos", icon: BedDouble },
    { path: "/hotels/event-spaces", label: "Espaços", icon: PartyPopper },
    { path: "/hotels/availability", label: "Agenda", icon: Calendar },
    { path: "/hotels/promotions", label: "Promoções", icon: Tag },
  ];

  const isActive = (path: string) => {
    if (path === "/hotels") {
      return location === "/hotels";
    }
    return location.startsWith(path);
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-50">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.path} href={item.path}>
              <div
                className={`flex flex-col items-center px-3 py-1.5 rounded-lg transition-colors ${
                  isActive(item.path)
                    ? "bg-emerald-50 text-emerald-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] mt-0.5 font-medium">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
