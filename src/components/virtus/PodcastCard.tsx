import { Podcast, formatDate, formatTime } from '@/lib/store';
import { Clock, Calendar, Play, User } from 'lucide-react';

interface PodcastCardProps {
  podcast: Podcast;
  onClick?: () => void;
}

export function PodcastCard({ podcast, onClick }: PodcastCardProps) {
  return (
    <div
      onClick={onClick}
      className="group relative bg-card/80 backdrop-blur-sm border border-border rounded-lg p-5 hover:border-primary/50 transition-all duration-300 cursor-pointer overflow-hidden"
    >
      {/* Color accent bar */}
      <div 
        className="absolute top-0 left-0 w-1 h-full"
        style={{ backgroundColor: podcast.color }}
      />
      
      {/* Topic badge */}
      <div className="flex items-center justify-between mb-3">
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
            Semana {podcast.weekNumber}/{podcast.totalWeeks}
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">
        {podcast.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
        {podcast.description}
      </p>

      {/* Guest badge */}
      {podcast.guest && (
        <div className="flex items-center gap-1.5 mb-3 text-xs">
          <User className="w-3.5 h-3.5 text-primary" />
          <span className="text-primary font-medium">Invitado: {podcast.guest}</span>
        </div>
      )}

      {/* Meta info */}
      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          <span>{formatDate(podcast.date)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" />
          <span>{formatTime(podcast.time)}</span>
        </div>
      </div>

      {/* Duration badge */}
      <div className="absolute bottom-5 right-5">
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <Play className="w-3 h-3" />
          {podcast.duration} min
        </span>
      </div>

      {/* Hover effect */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none"
        style={{ backgroundColor: podcast.color }}
      />
    </div>
  );
}
