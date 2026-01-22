import { useState, useMemo, useEffect } from 'react';
import { Podcast, Topic, fetchPodcasts, fetchTopics } from '@/lib/store';
import { PodcastCard } from './PodcastCard';
import { CalendarView } from './CalendarView';
import { PodcastModal } from './PodcastModal';
import { AdminLogin } from './AdminLogin';
import { Button } from '@/components/ui/button';
import { 
  LayoutGrid, 
  Calendar, 
  Lock, 
  Filter,
  Search,
  Youtube,
  CreditCard
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type ViewMode = 'cards' | 'calendar';

interface DashboardProps {
  onAdminLogin?: () => void;
}

export function Dashboard({ onAdminLogin }: DashboardProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('cards');
  const [podcasts, setPodcasts] = useState<Podcast[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [selectedPodcast, setSelectedPodcast] = useState<Podcast | null>(null);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const [podcastsData, topicsData] = await Promise.all([
        fetchPodcasts(),
        fetchTopics()
      ]);
      setPodcasts(podcastsData);
      setTopics(topicsData);
      setLoading(false);
    }
    loadData();
  }, []);

  const filteredPodcasts = useMemo(() => {
    let filtered = [...podcasts];
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.topic.toLowerCase().includes(query)
      );
    }
    
    if (selectedTopic !== 'all') {
      filtered = filtered.filter(p => p.topic === selectedTopic);
    }
    
    // Sort by date
    filtered.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    return filtered;
  }, [podcasts, searchQuery, selectedTopic]);

  const uniqueTopics = useMemo(() => {
    const topicSet = new Set(podcasts.map(p => p.topic));
    return Array.from(topicSet);
  }, [podcasts]);

  const handleAdminSuccess = () => {
    setShowAdminLogin(false);
    onAdminLogin?.();
  };

  return (
    <div className="min-h-screen virtus-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img 
                src="https://virtusfor.men/wp-content/uploads/2025/11/1080-logo2.webp" 
                alt="Virtus Logo" 
                className="h-10 w-auto"
              />
              <div>
                <h1 className="text-xl font-bold text-foreground">Virtus</h1>
                <p className="text-xs text-muted-foreground">Cronograma de Podcasts y Eventos</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button 
                variant="default" 
                size="sm"
                onClick={() => window.open('https://www.youtube.com/channel/UCKoaWTrWcIZ0h2qocPP-rkw?sub_confirmation=1', '_blank')}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                <Youtube className="w-4 h-4 mr-2" />
                Escuchar Podcast
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setShowAdminLogin(true)}
                className="text-muted-foreground hover:text-foreground"
              >
                <Lock className="w-4 h-4 mr-2" />
                Admin
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar podcasts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-card/50"
            />
          </div>

          {/* Topic Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <Select value={selectedTopic} onValueChange={setSelectedTopic}>
              <SelectTrigger className="w-[180px] bg-card/50">
                <SelectValue placeholder="Filtrar por tema" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los temas</SelectItem>
                {uniqueTopics.map(topic => (
                  <SelectItem key={topic} value={topic}>{topic}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-1 bg-card/50 rounded-lg p-1">
            <Button
              variant={viewMode === 'cards' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('cards')}
            >
              <LayoutGrid className="w-4 h-4 mr-2" />
              Tarjetas
            </Button>
            <Button
              variant={viewMode === 'calendar' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('calendar')}
            >
              <Calendar className="w-4 h-4 mr-2" />
              Calendario
            </Button>
          </div>
        </div>

        {/* Topic Legend */}
        <div className="flex flex-wrap gap-3 mb-6">
          {topics.map(topic => (
            <div 
              key={topic.id}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
              style={{ 
                backgroundColor: `${topic.color}20`,
                color: topic.color 
              }}
            >
              <span 
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: topic.color }}
              />
              {topic.name}
            </div>
          ))}
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : viewMode === 'cards' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPodcasts.map(podcast => (
              <PodcastCard
                key={podcast.id}
                podcast={podcast}
                onClick={() => setSelectedPodcast(podcast)}
              />
            ))}
            {filteredPodcasts.length === 0 && (
              <div className="col-span-full text-center py-12 text-muted-foreground">
                No se encontraron podcasts con los filtros seleccionados.
              </div>
            )}
          </div>
        ) : (
          <CalendarView 
            podcasts={filteredPodcasts}
            onPodcastClick={setSelectedPodcast}
          />
        )}
      </main>

      {/* Podcast Detail Modal */}
      <PodcastModal
        podcast={selectedPodcast}
        open={!!selectedPodcast}
        onClose={() => setSelectedPodcast(null)}
      />

      {/* Admin Login Modal */}
      <AdminLogin
        open={showAdminLogin}
        onClose={() => setShowAdminLogin(false)}
        onSuccess={handleAdminSuccess}
      />

      {/* Footer */}
      <footer className="bg-card/50 border-t border-border mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex justify-center">
            <a
              href="https://virtusfor.men/tarjeta/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-sm font-medium transition-colors border border-primary/20"
            >
              <CreditCard className="w-4 h-4" />
              Tarjeta Virtual
            </a>
          </div>

          {/* Copyright */}
          <div className="mt-6 pt-6 border-t border-border text-center">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Virtus. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
