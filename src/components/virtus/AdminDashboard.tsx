import { useState, useEffect } from 'react';
import { 
  Podcast, 
  Topic, 
  fetchPodcasts,
  fetchTopics,
  createPodcast,
  updatePodcast,
  deletePodcast as deletePodcastApi,
  createTopic,
  updateTopic,
  deleteTopic as deleteTopicApi
} from '@/lib/store';
import { PodcastForm } from './PodcastForm';
import { TopicManager } from './TopicManager';
import { Button } from '@/components/ui/button';
import { 
  Plus, 
  ArrowLeft, 
  Edit2, 
  Trash2, 
  Mic,
  Palette,
  Search
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { formatDate, formatTime } from '@/lib/store';

interface AdminDashboardProps {
  onBack: () => void;
}

export function AdminDashboard({ onBack }: AdminDashboardProps) {
  const [podcasts, setPodcasts] = useState<Podcast[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [showPodcastForm, setShowPodcastForm] = useState(false);
  const [editingPodcast, setEditingPodcast] = useState<Podcast | null>(null);
  const [deletingPodcast, setDeletingPodcast] = useState<Podcast | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadData = async () => {
    setLoading(true);
    const [podcastsData, topicsData] = await Promise.all([
      fetchPodcasts(),
      fetchTopics()
    ]);
    setPodcasts(podcastsData);
    setTopics(topicsData);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSavePodcast = async (podcast: Omit<Podcast, 'id'>) => {
    setSaving(true);
    try {
      if (editingPodcast) {
        const updated = await updatePodcast(editingPodcast.id, podcast);
        if (updated) {
          setPodcasts(podcasts.map(p => p.id === editingPodcast.id ? updated : p));
        }
      } else {
        const newPodcast = await createPodcast(podcast);
        if (newPodcast) {
          setPodcasts([...podcasts, newPodcast]);
        }
      }
    } catch (error) {
      console.error('Error saving podcast:', error);
    } finally {
      setSaving(false);
      setShowPodcastForm(false);
      setEditingPodcast(null);
    }
  };

  const handleDeletePodcast = async () => {
    if (deletingPodcast) {
      setSaving(true);
      try {
        const success = await deletePodcastApi(deletingPodcast.id);
        if (success) {
          setPodcasts(podcasts.filter(p => p.id !== deletingPodcast.id));
        }
      } catch (error) {
        console.error('Error deleting podcast:', error);
      } finally {
        setSaving(false);
        setDeletingPodcast(null);
      }
    }
  };

  const handleSaveTopics = async (newTopics: Topic[]) => {
    setTopics(newTopics);
  };
  
  const handleCreateTopic = async (topic: Omit<Topic, 'id'>): Promise<Topic | null> => {
    const newTopic = await createTopic(topic);
    if (newTopic) {
      setTopics([...topics, newTopic]);
    }
    return newTopic;
  };
  
  const handleUpdateTopic = async (id: string, topic: Omit<Topic, 'id'>): Promise<Topic | null> => {
    const updated = await updateTopic(id, topic);
    if (updated) {
      setTopics(topics.map(t => t.id === id ? updated : t));
    }
    return updated;
  };
  
  const handleDeleteTopic = async (id: string): Promise<boolean> => {
    const success = await deleteTopicApi(id);
    if (success) {
      setTopics(topics.filter(t => t.id !== id));
    }
    return success;
  };

  const filteredPodcasts = podcasts.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.topic.toLowerCase().includes(searchQuery.toLowerCase())
  ).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="min-h-screen virtus-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={onBack}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <img 
                src="https://virtusfor.men/wp-content/uploads/2025/11/1080-logo2.webp" 
                alt="Virtus Logo" 
                className="h-10 w-auto"
              />
              <div>
                <h1 className="text-xl font-bold text-foreground">Virtus Admin</h1>
                <p className="text-xs text-muted-foreground">Panel de Administración</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : (
        <Tabs defaultValue="podcasts" className="space-y-6">
          <TabsList className="bg-card/50">
            <TabsTrigger value="podcasts" className="gap-2">
              <Mic className="w-4 h-4" />
              Podcasts
            </TabsTrigger>
            <TabsTrigger value="topics" className="gap-2">
              <Palette className="w-4 h-4" />
              Temas
            </TabsTrigger>
          </TabsList>

          <TabsContent value="podcasts" className="space-y-6">
            {/* Controls */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar podcasts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-card/50"
                />
              </div>
              <Button onClick={() => setShowPodcastForm(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Nuevo Podcast
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4">
                <div className="text-3xl font-bold text-primary">{podcasts.length}</div>
                <div className="text-sm text-muted-foreground">Total Podcasts</div>
              </div>
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4">
                <div className="text-3xl font-bold text-primary">{topics.length}</div>
                <div className="text-sm text-muted-foreground">Temas</div>
              </div>
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4">
                <div className="text-3xl font-bold text-primary">
                  {podcasts.filter(p => new Date(p.date) > new Date()).length}
                </div>
                <div className="text-sm text-muted-foreground">Próximos</div>
              </div>
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4">
                <div className="text-3xl font-bold text-primary">
                  {Math.round(podcasts.reduce((acc, p) => acc + p.duration, 0) / 60)}h
                </div>
                <div className="text-sm text-muted-foreground">Contenido Total</div>
              </div>
            </div>

            {/* Podcasts Table */}
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead>Título</TableHead>
                    <TableHead>Tema</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Hora</TableHead>
                    <TableHead>Semana</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPodcasts.map(podcast => (
                    <TableRow key={podcast.id}>
                      <TableCell className="font-medium">{podcast.title}</TableCell>
                      <TableCell>
                        <span
                          className="px-2 py-1 text-xs font-semibold rounded-full"
                          style={{ 
                            backgroundColor: `${podcast.color}20`,
                            color: podcast.color 
                          }}
                        >
                          {podcast.topic}
                        </span>
                      </TableCell>
                      <TableCell>{formatDate(podcast.date)}</TableCell>
                      <TableCell>{formatTime(podcast.time)}</TableCell>
                      <TableCell>
                        {podcast.weekNumber && podcast.totalWeeks 
                          ? `${podcast.weekNumber}/${podcast.totalWeeks}` 
                          : '-'
                        }
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => {
                              setEditingPodcast(podcast);
                              setShowPodcastForm(true);
                            }}
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            className="text-destructive hover:text-destructive"
                            onClick={() => setDeletingPodcast(podcast)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                  {filteredPodcasts.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                        No se encontraron podcasts.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="topics">
            <TopicManager 
              topics={topics} 
              onSave={handleSaveTopics}
              onCreate={handleCreateTopic}
              onUpdate={handleUpdateTopic}
              onDelete={handleDeleteTopic}
            />
          </TabsContent>
        </Tabs>
        )}
      </main>

      {/* Podcast Form Dialog */}
      <PodcastForm
        open={showPodcastForm}
        onClose={() => {
          setShowPodcastForm(false);
          setEditingPodcast(null);
        }}
        onSave={handleSavePodcast}
        podcast={editingPodcast}
        topics={topics}
      />

      {/* Delete Confirmation */}
      <AlertDialog open={!!deletingPodcast} onOpenChange={() => setDeletingPodcast(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar podcast?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. El podcast "{deletingPodcast?.title}" será eliminado permanentemente.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeletePodcast} className="bg-destructive hover:bg-destructive/90">
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
