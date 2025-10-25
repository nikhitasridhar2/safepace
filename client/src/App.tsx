import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { Iphone } from "@/pages/Iphone";
import { Login } from "@/pages/Login";
import { SignUp } from "@/pages/SignUp";
import { Register } from "@/pages/Register";
import { StudentProfile } from "@/pages/StudentProfile";
import { HelperProfile } from "@/pages/HelperProfile";
import { Home } from "@/pages/Home";
import { Matches } from "@/pages/Matches";
import { useLocation } from "wouter";

function HomeWrapper() {
  const [location] = useLocation();
  const params = new URLSearchParams(location.split('?')[1]);
  const userType = (params.get('type') || 'student') as "student" | "helper";
  return <Home userType={userType} />;
}

function Router() {
  return (
    <Switch>
      {/* Add pages below */}
      <Route path="/" component={Iphone} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={SignUp} />
      <Route path="/register" component={Register} />
      <Route path="/student-profile" component={StudentProfile} />
      <Route path="/helper-profile" component={HelperProfile} />
      <Route path="/home" component={HomeWrapper} />
      <Route path="/matches" component={Matches} />
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
