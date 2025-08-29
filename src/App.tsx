import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Formation from './pages/Formation';
import Evangelization from './pages/Evangelization';
import News from './pages/News';
import Events from './pages/Events';
import Documents from './pages/Documents';
import Donation from './pages/Donation';
import NotFound from './pages/NotFound';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/formation" element={<Formation />} />
              <Route path="/evangelization" element={<Evangelization />} />
              <Route path="/news" element={<News />} />
              <Route path="/news/latest" element={<News />} />
              <Route path="/events" element={<Events />} />
              <Route path="/documents" element={<Documents />} />
              <Route path="/donation" element={<Donation />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
