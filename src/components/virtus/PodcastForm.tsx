import { useState, useEffect } from 'react';
import { Podcast, Topic } from '@/lib/store';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface PodcastFormProps {
  open: boolean;
  onClose: () => void;
  onSave: (podcast: Omit<Podcast, 'id'>) => void;
  podcast?: Podcast | null;
  topics: Topic[];
}

export function PodcastForm({ open, onClose, onSave, podcast, topics }: PodcastFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    topic: '',
    description: '',
    date: '',
    time: '19:00',
    duration: 60,
    weekNumber: 1,
    totalWeeks: 4,
    color: '#C9A227',
    guest: ''
  });

  useEffect(() => {
    if (podcast) {
      setFormData({
        title: podcast.title,
        topic: podcast.topic,
        description: podcast.description,
        date: podcast.date,
        time: podcast.time,
        duration: podcast.duration,
        weekNumber: podcast.weekNumber || 1,
        totalWeeks: podcast.totalWeeks || 4,
        color: podcast.color,
        guest: podcast.guest || ''
      });
    } else {
      setFormData({
        title: '',
        topic: topics[0]?.name || '',
        description: '',
        date: new Date().toISOString().split('T')[0],
        time: '19:00',
        duration: 60,
        weekNumber: 1,
        totalWeeks: 4,
        color: topics[0]?.color || '#C9A227',
        guest: ''
      });
    }
  }, [podcast, topics, open]);

  const handleTopicChange = (topicName: string) => {
    const topic = topics.find(t => t.name === topicName);
    setFormData({
      ...formData,
      topic: topicName,
      color: topic?.color || formData.color
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] bg-card border-border max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {podcast ? 'Editar Podcast' : 'Nuevo Podcast'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="title">Título</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Nombre del podcast"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="topic">Tema</Label>
            <Select value={formData.topic} onValueChange={handleTopicChange}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar tema" />
              </SelectTrigger>
              <SelectContent>
                {topics.map(topic => (
                  <SelectItem key={topic.id} value={topic.name}>
                    <div className="flex items-center gap-2">
                      <span 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: topic.color }}
                      />
                      {topic.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descripción</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Descripción del podcast"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Fecha</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="time">Hora</Label>
              <Input
                id="time"
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="duration">Duración (min)</Label>
              <Input
                id="duration"
                type="number"
                min={1}
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) || 60 })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="weekNumber">Semana #</Label>
              <Input
                id="weekNumber"
                type="number"
                min={1}
                value={formData.weekNumber}
                onChange={(e) => setFormData({ ...formData, weekNumber: parseInt(e.target.value) || 1 })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="totalWeeks">Total Semanas</Label>
              <Input
                id="totalWeeks"
                type="number"
                min={1}
                value={formData.totalWeeks}
                onChange={(e) => setFormData({ ...formData, totalWeeks: parseInt(e.target.value) || 4 })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="guest">Invitado (opcional)</Label>
            <Input
              id="guest"
              value={formData.guest}
              onChange={(e) => setFormData({ ...formData, guest: e.target.value })}
              placeholder="Nombre del invitado"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="color">Color</Label>
            <div className="flex items-center gap-3">
              <Input
                id="color"
                type="color"
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                className="w-14 h-10 p-1 cursor-pointer"
              />
              <Input
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                placeholder="#RRGGBB"
                className="flex-1"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" className="flex-1">
              {podcast ? 'Guardar Cambios' : 'Crear Podcast'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
