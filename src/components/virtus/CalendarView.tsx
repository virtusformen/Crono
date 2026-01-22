import { useMemo, useState } from 'react';
import { Podcast, formatTime } from '@/lib/store';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CalendarViewProps {
  podcasts: Podcast[];
  onPodcastClick?: (podcast: Podcast) => void;
}

const DAYS_ES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const MONTHS_ES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

export function CalendarView({ podcasts, onPodcastClick }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const calendarData = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startingDay = firstDay.getDay();
    const totalDays = lastDay.getDate();

    const days: { date: Date | null; podcasts: Podcast[] }[] = [];

    // Empty cells before first day
    for (let i = 0; i < startingDay; i++) {
      days.push({ date: null, podcasts: [] });
    }

    // Days of the month
    for (let day = 1; day <= totalDays; day++) {
      const date = new Date(year, month, day);
      const dateStr = date.toISOString().split('T')[0];
      const dayPodcasts = podcasts.filter(p => p.date === dateStr);
      days.push({ date, podcasts: dayPodcasts });
    }

    return days;
  }, [currentDate, podcasts]);

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const isToday = (date: Date | null) => {
    if (!date) return false;
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  return (
    <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">
          {MONTHS_ES[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h2>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={goToToday}>
            Hoy
          </Button>
          <Button variant="outline" size="icon" onClick={goToPreviousMonth}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={goToNextMonth}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS_ES.map(day => (
          <div key={day} className="text-center text-sm font-semibold text-muted-foreground py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {calendarData.map((cell, index) => (
          <div
            key={index}
            className={`min-h-[100px] p-2 rounded-lg border transition-colors ${
              cell.date 
                ? 'border-border/50 hover:border-primary/30 bg-background/30' 
                : 'border-transparent'
            } ${isToday(cell.date) ? 'ring-2 ring-primary/50' : ''}`}
          >
            {cell.date && (
              <>
                <div className={`text-sm font-medium mb-1 ${
                  isToday(cell.date) ? 'text-primary' : 'text-muted-foreground'
                }`}>
                  {cell.date.getDate()}
                </div>
                <div className="space-y-1 max-h-[80px] overflow-y-auto custom-scrollbar">
                  {cell.podcasts.map(podcast => (
                    <div
                      key={podcast.id}
                      onClick={() => onPodcastClick?.(podcast)}
                      className="text-xs p-1.5 rounded cursor-pointer transition-all hover:scale-[1.02]"
                      style={{
                        backgroundColor: `${podcast.color}20`,
                        borderLeft: `2px solid ${podcast.color}`
                      }}
                    >
                      <div className="font-medium truncate" style={{ color: podcast.color }}>
                        {podcast.title}
                      </div>
                      <div className="text-muted-foreground">
                        {formatTime(podcast.time)}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
