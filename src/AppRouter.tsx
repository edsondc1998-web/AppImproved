import { Route, Switch } from 'wouter';

import SearchRides from './apps/main-app/pages/Rides/search';
import MainApp from './apps/main-app/App';
import DriversApp from './apps/drivers-app/App';
import AdminApp from './apps/admin-app/App';

import LoginPage from './pages/login';
import SignupPage from './pages/signup';
import NotFoundPage from './pages/not-found';

function AppRouter() {
  console.log('🔀 AppRouter - Path:', window.location.pathname);

  return (
    <Switch>
      {/* 1. Autenticação */}
      <Route path="/login" component={LoginPage} />
      <Route path="/signup" component={SignupPage} />

      {/* 2. Rides */}
      <Route path="/rides/search" component={SearchRides} />

      {/* 3. Drivers App */}
      <Route path="/drivers/*" component={DriversApp} />
      <Route path="/drivers" component={DriversApp} />

      {/* 4. Admin App */}
      <Route path="/admin/*" component={AdminApp} />
      <Route path="/admin" component={AdminApp} />

      {/* 5. Aplicação principal */}
      <Route path="/:rest*" component={MainApp} />
      <Route path="/" component={MainApp} />

      {/* 6. 404 */}
      <Route component={NotFoundPage} />
    </Switch>
  );
}

export default AppRouter;
