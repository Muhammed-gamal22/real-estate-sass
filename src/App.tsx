import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useParams } from "react-router-dom";
import Index from "./pages/Index";
import Properties from "./pages/Properties/Properties";
import Projects from "./pages/Projects";
import Units from "./pages/Units";
import Leads from "./pages/Leads";
import UsersPage from "./pages/UsersPage";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import { Provider } from "react-redux";
import Property from "./pages/Property/Property";
import PagesLayoutWrapper from "./Layouts/PagesLayoutWrapper";
import EditProperty from "./pages/EditProperty/EditProperty";
import Login from "./pages/auth/Login";
import { useTokenStore } from "./store/services/token-store";
import DashboardRedirect from "./pages/auth/DashboardRedirect";
import LoginRedirect from "./pages/auth/LoginRedirect";
import { Suspense } from "react"
import Messages from "./pages/Messages";
const queryClient = new QueryClient();

const App = () => {
  const { token } = useTokenStore();
  const isAuthenticated = !!token;
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/login/:id" element={isAuthenticated ? <DashboardRedirect /> : <Login />} />
            <Route path="/companies/:id" element={isAuthenticated ? <PagesLayoutWrapper /> : <LoginRedirect />}>
              <Route index element={<Index />} />
              <Route path="properties" element={<Properties />} />
              <Route path="messages" element={<Messages />} />
              <Route path="properties/:propertyId" element={<Property />} />
              <Route path="properties/:propertyId/edit" element={<EditProperty />} />
              <Route path="projects" element={<Projects />} />
              <Route path="units" element={<Units />} />
              <Route path="leads" element={<Leads />} />
              <Route path="users" element={<UsersPage />} />
              <Route path="reports" element={<Reports />} />
              <Route path="settings" element={<Settings />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
