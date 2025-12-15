import { Route, Switch } from "wouter";
import { Toaster } from "@/shared/components/ui/toaster";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import HotelsHeader from "./components/HotelsHeader";
import HotelsMobileNav from "./components/HotelsMobileNav";
import NotFound from "./pages/not-found";
import Dashboard from "./pages/dashboard";
import RoomTypesPage from "./pages/room-types";
import EventSpacesPage from "./pages/event-spaces";
import PromotionsPage from "./pages/promotions";
import AvailabilityPage from "./pages/availability";
import SettingsPage from "./pages/settings";

const queryClient = new QueryClient();

export default function HotelsApp() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gray-50">
        <HotelsHeader />
        
        <main className="pb-20 md:pb-0">
          <Switch>
            <Route path="/hotels" component={Dashboard} />
            <Route path="/hotels/room-types" component={RoomTypesPage} />
            <Route path="/hotels/event-spaces" component={EventSpacesPage} />
            <Route path="/hotels/promotions" component={PromotionsPage} />
            <Route path="/hotels/availability" component={AvailabilityPage} />
            <Route path="/hotels/settings" component={SettingsPage} />
            <Route component={NotFound} />
          </Switch>
        </main>
        
        <HotelsMobileNav />
        <Toaster />
      </div>
    </QueryClientProvider>
  );
}
