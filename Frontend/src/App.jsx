import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import Layout from "./components/layout/Layout";
import Index from "./pages/Index";
import LogoGenerator from "./pages/LogoGenerator";
import QRGenerator from "./pages/QRGenerator";
import PortfolioGenerator from "./pages/PortfolioGenerator";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route
              path="/logo-generator"
              element={
                <ProtectedRoute>
                  <LogoGenerator />
                </ProtectedRoute>
              }
            />
            <Route path="/qr-generator" element={<QRGenerator />} />
            <Route
              path="/portfolio-generator"
              element={
                <ProtectedRoute>
                  <PortfolioGenerator />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            {/* Catch-all route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;