import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import SearchResults from './pages/SearchResults';
import StoreDetail from './pages/StoreDetail';
import AppsPage from './pages/AppsPage';
import OffersPage from './pages/OffersPage';
import RadarPage from './pages/RadarPage';
import LocatariosPage from './pages/LocatariosPage';
import NotFound from './pages/NotFound';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/results" element={<SearchResults />} />
          <Route path="/store/:id" element={<StoreDetail />} />
          <Route path="/apps" element={<AppsPage />} />
          <Route path="/offers" element={<OffersPage />} />
          <Route path="/radar" element={<RadarPage />} />
          <Route path="/locatarios" element={<LocatariosPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;