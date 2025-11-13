
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/layout";
import { AuthProvider } from "./context/auth-context";
import Index from "./pages/Index";
import Services from "./pages/Services";
import NotFound from "./pages/NotFound";
import About from "./pages/about";
import Contact from "./pages/Contact";
import Login from "./pages/login";
import GetStarted from "./pages/getstarted";
import Careers from "./pages/careers";
import CaseStudies from "./pages/CaseStudies";
import HiddenRegister from "./pages/hidden-register";
import MailPage from "./pages/mail";
import { ProtectedRoute } from "./components/auth/protected-route";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Index />} />
              <Route path="/services" element={<Services />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/login" element={<Login />} />
              <Route path="/getstarted" element={<GetStarted />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/admin/register" element={<HiddenRegister />} />
              <Route
                path="/mail"
                element={
                  <ProtectedRoute>
                    <MailPage />
                  </ProtectedRoute>
                }
              />

              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
