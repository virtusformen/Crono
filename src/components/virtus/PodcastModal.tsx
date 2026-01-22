import { Podcast, formatDate, formatTime, generateGoogleCalendarUrl, generateICalUrl } from '@/lib/store';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Clock, Calendar, Play, Mic, User, CalendarPlus, Apple, Download } from 'lucide-react';

interface PodcastModalProps {
  podcast: Podcast | null;
  open: boolean;
  onClose: () => void;
}

export function PodcastModal({ podcast, open, onClose }: PodcastModalProps) {
  if (!podcast) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] bg-card border-border">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <span
              className="px-3 py-1 text-xs font-semibold rounded-full"
              style={{ 
                backgroundColor: `${podcast.color}20`,
                color: podcast.color 
              }}
            >
              {podcast.topic}
            </span>
            {podcast.weekNumber && podcast.totalWeeks && (
              <span className="text-xs text-muted-foreground">
                Semana {podcast.weekNumber} de {podcast.totalWeeks}
              </span>
            )}
          </div>
          <DialogTitle className="text-xl font-bold text-foreground">
            {podcast.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Description */}
          <p className="text-muted-foreground">
            {podcast.description}
          </p>

          {/* Guest info */}
          {podcast.guest && (
            <div className="flex items-center gap-3 p-4 rounded-lg bg-primary/10 border border-primary/20">
              <User className="w-5 h-5 text-primary" />
              <div>
                <div className="text-xs text-muted-foreground">Invitado Especial</div>
                <div className="text-base font-semibold text-primary">{podcast.guest}</div>
              </div>
            </div>
          )}

          {/* Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-background/50">
              <Calendar className="w-5 h-5 text-primary" />
              <div>
                <div className="text-xs text-muted-foreground">Fecha</div>
                <div className="text-sm font-medium">{formatDate(podcast.date)}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 rounded-lg bg-background/50">
              <Clock className="w-5 h-5 text-primary" />
              <div>
                <div className="text-xs text-muted-foreground">Hora</div>
                <div className="text-sm font-medium">{formatTime(podcast.time)}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 rounded-lg bg-background/50">
              <Play className="w-5 h-5 text-primary" />
              <div>
                <div className="text-xs text-muted-foreground">Duración</div>
                <div className="text-sm font-medium">{podcast.duration} minutos</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 rounded-lg bg-background/50">
              <Mic className="w-5 h-5 text-primary" />
              <div>
                <div className="text-xs text-muted-foreground">Formato</div>
                <div className="text-sm font-medium">Podcast en vivo</div>
              </div>
            </div>
          </div>

          {/* Add to Calendar buttons */}
          <div className="space-y-2">
            <div className="text-sm font-medium text-foreground flex items-center gap-2">
              <CalendarPlus className="w-4 h-4" />
              Agregar a tu calendario
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => window.open(generateGoogleCalendarUrl(podcast), '_blank')}
              >
                <Calendar className="w-4 h-4 mr-2" />
                Google Calendar
              </Button>
              <a
                href={generateICalUrl(podcast)}
                download={`virtus-${podcast.title.toLowerCase().replace(/\s+/g, '-')}.ics`}
                className="flex-1"
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                >
                  <Download className="w-4 h-4 mr-2" />
                  iPhone/Outlook
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center">
              Incluye recordatorios 30 min y 1 hora antes
            </p>
          </div>

          {/* Color indicator */}
          <div 
            className="h-1 rounded-full"
            style={{ backgroundColor: podcast.color }}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
