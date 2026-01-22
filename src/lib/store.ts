import { supabase } from './supabase';

// Types
export interface Podcast {
  id: string;
  title: string;
  topic: string;
  description: string;
  date: string; // ISO date string
  time: string; // HH:mm format
  duration: number; // minutes
  weekNumber?: number;
  totalWeeks?: number;
  color: string;
  guest?: string; // Nombre del invitado
}

export interface Topic {
  id: string;
  name: string;
  color: string;
  weeks: number;
  dayOfWeek: number; // 0-6 (Sunday-Saturday)
  time: string;
}

// Default topics with colors (used as fallback)
export const defaultTopics: Topic[] = [
  { id: '1', name: 'Finanzas', color: '#C9A227', weeks: 5, dayOfWeek: 1, time: '19:00' },
  { id: '2', name: 'Liderazgo', color: '#4A90A4', weeks: 4, dayOfWeek: 2, time: '20:00' },
  { id: '3', name: 'Espiritualidad', color: '#7B68EE', weeks: 6, dayOfWeek: 3, time: '19:00' },
  { id: '4', name: 'Relaciones', color: '#CD5C5C', weeks: 4, dayOfWeek: 4, time: '20:00' },
  { id: '5', name: 'Salud', color: '#3CB371', weeks: 3, dayOfWeek: 5, time: '18:00' },
];

// Supabase API functions

export async function fetchPodcasts(): Promise<Podcast[]> {
  const { data, error } = await supabase
    .from('podcasts')
    .select('*')
    .order('date', { ascending: true });
  
  if (error) {
    console.error('Error fetching podcasts:', error);
    return [];
  }
  
  return (data || []).map(p => ({
    id: p.id,
    title: p.title,
    topic: p.topic,
    description: p.description || '',
    date: p.date,
    time: p.time,
    duration: p.duration,
    weekNumber: p.week_number ?? undefined,
    totalWeeks: p.total_weeks ?? undefined,
    color: p.color || '#C9A227',
    guest: p.guest ?? undefined,
  }));
}

export async function createPodcast(podcast: Omit<Podcast, 'id'>): Promise<Podcast | null> {
  const { data, error } = await supabase
    .from('podcasts')
    .insert({
      title: podcast.title,
      topic: podcast.topic,
      description: podcast.description,
      date: podcast.date,
      time: podcast.time,
      duration: podcast.duration,
      week_number: podcast.weekNumber,
      total_weeks: podcast.totalWeeks,
      color: podcast.color,
      guest: podcast.guest,
    })
    .select()
    .single();
  
  if (error) {
    console.error('Error creating podcast:', error);
    return null;
  }
  
  return {
    id: data.id,
    title: data.title,
    topic: data.topic,
    description: data.description || '',
    date: data.date,
    time: data.time,
    duration: data.duration,
    weekNumber: data.week_number ?? undefined,
    totalWeeks: data.total_weeks ?? undefined,
    color: data.color || '#C9A227',
    guest: data.guest ?? undefined,
  };
}

export async function updatePodcast(id: string, podcast: Omit<Podcast, 'id'>): Promise<Podcast | null> {
  const { data, error } = await supabase
    .from('podcasts')
    .update({
      title: podcast.title,
      topic: podcast.topic,
      description: podcast.description,
      date: podcast.date,
      time: podcast.time,
      duration: podcast.duration,
      week_number: podcast.weekNumber,
      total_weeks: podcast.totalWeeks,
      color: podcast.color,
      guest: podcast.guest,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();
  
  if (error) {
    console.error('Error updating podcast:', error);
    return null;
  }
  
  return {
    id: data.id,
    title: data.title,
    topic: data.topic,
    description: data.description || '',
    date: data.date,
    time: data.time,
    duration: data.duration,
    weekNumber: data.week_number ?? undefined,
    totalWeeks: data.total_weeks ?? undefined,
    color: data.color || '#C9A227',
    guest: data.guest ?? undefined,
  };
}

export async function deletePodcast(id: string): Promise<boolean> {
  const { error } = await supabase
    .from('podcasts')
    .delete()
    .eq('id', id);
  
  if (error) {
    console.error('Error deleting podcast:', error);
    return false;
  }
  
  return true;
}

export async function fetchTopics(): Promise<Topic[]> {
  const { data, error } = await supabase
    .from('topics')
    .select('*')
    .order('name', { ascending: true });
  
  if (error) {
    console.error('Error fetching topics:', error);
    return defaultTopics;
  }
  
  return (data || []).map(t => ({
    id: t.id,
    name: t.name,
    color: t.color,
    weeks: t.weeks,
    dayOfWeek: t.day_of_week,
    time: t.time,
  }));
}

export async function createTopic(topic: Omit<Topic, 'id'>): Promise<Topic | null> {
  const { data, error } = await supabase
    .from('topics')
    .insert({
      name: topic.name,
      color: topic.color,
      weeks: topic.weeks,
      day_of_week: topic.dayOfWeek,
      time: topic.time,
    })
    .select()
    .single();
  
  if (error) {
    console.error('Error creating topic:', error);
    return null;
  }
  
  return {
    id: data.id,
    name: data.name,
    color: data.color,
    weeks: data.weeks,
    dayOfWeek: data.day_of_week,
    time: data.time,
  };
}

export async function updateTopic(id: string, topic: Omit<Topic, 'id'>): Promise<Topic | null> {
  const { data, error } = await supabase
    .from('topics')
    .update({
      name: topic.name,
      color: topic.color,
      weeks: topic.weeks,
      day_of_week: topic.dayOfWeek,
      time: topic.time,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();
  
  if (error) {
    console.error('Error updating topic:', error);
    return null;
  }
  
  return {
    id: data.id,
    name: data.name,
    color: data.color,
    weeks: data.weeks,
    dayOfWeek: data.day_of_week,
    time: data.time,
  };
}

export async function deleteTopic(id: string): Promise<boolean> {
  const { error } = await supabase
    .from('topics')
    .delete()
    .eq('id', id);
  
  if (error) {
    console.error('Error deleting topic:', error);
    return false;
  }
  
  return true;
}

// Legacy functions for backward compatibility (sync versions that return empty arrays)
export function loadPodcasts(): Podcast[] {
  return [];
}

export function savePodcasts(_podcasts: Podcast[]): void {
  // Deprecated - use createPodcast/updatePodcast/deletePodcast instead
}

export function loadTopics(): Topic[] {
  return defaultTopics;
}

export function saveTopics(_topics: Topic[]): void {
  // Deprecated - use createTopic/updateTopic/deleteTopic instead
}

export function generateId(): string {
  return crypto.randomUUID();
}

// Date helpers
export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

export function formatTime(time: string): string {
  const [hours, minutes] = time.split(':');
  const h = parseInt(hours);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}:${minutes} ${ampm}`;
}

export function getDayOfWeek(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('es-ES', { weekday: 'long' });
}

export function getWeekNumber(dateStr: string): number {
  const date = new Date(dateStr + 'T00:00:00');
  const startOfYear = new Date(date.getFullYear(), 0, 1);
  const days = Math.floor((date.getTime() - startOfYear.getTime()) / (24 * 60 * 60 * 1000));
  return Math.ceil((days + startOfYear.getDay() + 1) / 7);
}

// Calendar URL generators
export function generateGoogleCalendarUrl(podcast: Podcast): string {
  const startDate = new Date(`${podcast.date}T${podcast.time}:00`);
  const endDate = new Date(startDate.getTime() + podcast.duration * 60 * 1000);
  
  const formatDateTime = (date: Date) => {
    return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  };
  
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: podcast.title,
    dates: `${formatDateTime(startDate)}/${formatDateTime(endDate)}`,
    details: `${podcast.description}${podcast.guest ? `\n\nInvitado: ${podcast.guest}` : ''}\n\nTema: ${podcast.topic}\n\nVer en YouTube: https://www.youtube.com/channel/UCKoaWTrWcIZ0h2qocPP-rkw`,
    sf: 'true'
  });
  
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function generateICalUrl(podcast: Podcast): string {
  const startDate = new Date(`${podcast.date}T${podcast.time}:00`);
  const endDate = new Date(startDate.getTime() + podcast.duration * 60 * 1000);
  
  const formatICalDate = (date: Date) => {
    return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  };
  
  const description = `${podcast.description}${podcast.guest ? `\\n\\nInvitado: ${podcast.guest}` : ''}\\n\\nTema: ${podcast.topic}\\n\\nVer en YouTube: https://www.youtube.com/channel/UCKoaWTrWcIZ0h2qocPP-rkw`;
  
  const icalContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Virtus//Podcast//ES
BEGIN:VEVENT
DTSTART:${formatICalDate(startDate)}
DTEND:${formatICalDate(endDate)}
SUMMARY:${podcast.title}
DESCRIPTION:${description}
BEGIN:VALARM
TRIGGER:-PT30M
ACTION:DISPLAY
DESCRIPTION:Recordatorio: ${podcast.title} comienza en 30 minutos
END:VALARM
BEGIN:VALARM
TRIGGER:-PT1H
ACTION:DISPLAY
DESCRIPTION:Recordatorio: ${podcast.title} comienza en 1 hora
END:VALARM
END:VEVENT
END:VCALENDAR`;

  return `data:text/calendar;charset=utf-8,${encodeURIComponent(icalContent)}`;
}
