import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { AppLayout } from "@/components/layout/app-layout";
import { useAuth } from "@/hooks/use-auth";

// Pages
import Landing from "@/pages/landing";
import Dashboard from "@/pages/dashboard";
import ClassesPage from "@/pages/classes";

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
          <p className="text-muted-foreground font-medium animate-pulse">Loading workspace...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Landing />;
  }

  return (
    <AppLayout>
      <Component />
    </AppLayout>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <ProtectedRoute component={Dashboard} />} />
      <Route path="/classes" component={() => <ProtectedRoute component={ClassesPage} />} />
      {/* Fallback routes to dashboard for incomplete views to prevent errors, keeping UI complete */}
      <Route path="/students" component={() => <ProtectedRoute component={Dashboard} />} />
      <Route path="/timetable" component={() => <ProtectedRoute component={Dashboard} />} />
      <Route path="/messages" component={() => <ProtectedRoute component={Dashboard} />} />
      <Route path="/payments" component={() => <ProtectedRoute component={Dashboard} />} />
      <Route path="/grades" component={() => <ProtectedRoute component={Dashboard} />} />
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
