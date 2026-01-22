import { useState } from 'react';
import { Topic } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, Trash2, Edit2, Check, X, Loader2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const DAYS_ES = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

interface TopicManagerProps {
  topics: Topic[];
  onSave: (topics: Topic[]) => void;
  onCreate?: (topic: Omit<Topic, 'id'>) => Promise<Topic | null>;
  onUpdate?: (id: string, topic: Omit<Topic, 'id'>) => Promise<Topic | null>;
  onDelete?: (id: string) => Promise<boolean>;
}

export function TopicManager({ topics, onSave, onCreate, onUpdate, onDelete }: TopicManagerProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingData, setEditingData] = useState<Topic | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [saving, setSaving] = useState(false);
  const [newTopic, setNewTopic] = useState<Partial<Topic>>({
    name: '',
    color: '#C9A227',
    weeks: 4,
    dayOfWeek: 1,
    time: '19:00'
  });

  const handleEdit = (topic: Topic) => {
    setEditingId(topic.id);
    setEditingData({ ...topic });
  };

  const handleSaveEdit = async () => {
    if (editingData && onUpdate) {
      setSaving(true);
      try {
        await onUpdate(editingData.id, {
          name: editingData.name,
          color: editingData.color,
          weeks: editingData.weeks,
          dayOfWeek: editingData.dayOfWeek,
          time: editingData.time
        });
      } finally {
        setSaving(false);
        setEditingId(null);
        setEditingData(null);
      }
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditingData(null);
  };

  const handleDelete = async (id: string) => {
    if (onDelete) {
      setSaving(true);
      try {
        await onDelete(id);
      } finally {
        setSaving(false);
      }
    }
  };

  const handleAddTopic = async () => {
    if (newTopic.name && onCreate) {
      setSaving(true);
      try {
        await onCreate({
          name: newTopic.name,
          color: newTopic.color || '#C9A227',
          weeks: newTopic.weeks || 4,
          dayOfWeek: newTopic.dayOfWeek || 1,
          time: newTopic.time || '19:00'
        });
        setNewTopic({
          name: '',
          color: '#C9A227',
          weeks: 4,
          dayOfWeek: 1,
          time: '19:00'
        });
        setIsAdding(false);
      } finally {
        setSaving(false);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Gestión de Temas</h2>
        <Button onClick={() => setIsAdding(true)} disabled={isAdding}>
          <Plus className="w-4 h-4 mr-2" />
          Nuevo Tema
        </Button>
      </div>

      {/* Add New Topic Form */}
      {isAdding && (
        <div className="bg-card/50 backdrop-blur-sm border border-primary/30 rounded-lg p-4 space-y-4">
          <h3 className="font-medium">Agregar Nuevo Tema</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="space-y-2">
              <Label>Nombre</Label>
              <Input
                value={newTopic.name}
                onChange={(e) => setNewTopic({ ...newTopic, name: e.target.value })}
                placeholder="Nombre del tema"
              />
            </div>
            <div className="space-y-2">
              <Label>Color</Label>
              <div className="flex gap-2">
                <Input
                  type="color"
                  value={newTopic.color}
                  onChange={(e) => setNewTopic({ ...newTopic, color: e.target.value })}
                  className="w-14 h-10 p-1"
                />
                <Input
                  value={newTopic.color}
                  onChange={(e) => setNewTopic({ ...newTopic, color: e.target.value })}
                  className="flex-1"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Semanas</Label>
              <Input
                type="number"
                min={1}
                value={newTopic.weeks}
                onChange={(e) => setNewTopic({ ...newTopic, weeks: parseInt(e.target.value) || 4 })}
              />
            </div>
            <div className="space-y-2">
              <Label>Día</Label>
              <Select 
                value={String(newTopic.dayOfWeek)} 
                onValueChange={(v) => setNewTopic({ ...newTopic, dayOfWeek: parseInt(v) })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DAYS_ES.map((day, i) => (
                    <SelectItem key={i} value={String(i)}>{day}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Hora</Label>
              <Input
                type="time"
                value={newTopic.time}
                onChange={(e) => setNewTopic({ ...newTopic, time: e.target.value })}
              />
            </div>
          </div>
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => setIsAdding(false)}>
              Cancelar
            </Button>
            <Button onClick={handleAddTopic} disabled={saving}>
              {saving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Agregar Tema
            </Button>
          </div>
        </div>
      )}

      {/* Topics List */}
      <div className="space-y-3">
        {topics.map(topic => (
          <div 
            key={topic.id}
            className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4"
          >
            {editingId === topic.id ? (
              <div className="grid grid-cols-1 md:grid-cols-6 gap-4 items-end">
                <div className="space-y-2">
                  <Label>Nombre</Label>
                  <Input
                    value={editingData?.name || ''}
                    onChange={(e) => setEditingData({ ...editingData!, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Color</Label>
                  <div className="flex gap-2">
                    <Input
                      type="color"
                      value={editingData?.color || ''}
                      onChange={(e) => setEditingData({ ...editingData!, color: e.target.value })}
                      className="w-12 h-10 p-1"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Semanas</Label>
                  <Input
                    type="number"
                    min={1}
                    value={editingData?.weeks || 4}
                    onChange={(e) => setEditingData({ ...editingData!, weeks: parseInt(e.target.value) || 4 })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Día</Label>
                  <Select 
                    value={String(editingData?.dayOfWeek || 0)} 
                    onValueChange={(v) => setEditingData({ ...editingData!, dayOfWeek: parseInt(v) })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {DAYS_ES.map((day, i) => (
                        <SelectItem key={i} value={String(i)}>{day}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Hora</Label>
                  <Input
                    type="time"
                    value={editingData?.time || '19:00'}
                    onChange={(e) => setEditingData({ ...editingData!, time: e.target.value })}
                  />
                </div>
                <div className="flex gap-2">
                  <Button size="icon" onClick={handleSaveEdit} disabled={saving}>
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                  </Button>
                  <Button size="icon" variant="outline" onClick={handleCancelEdit} disabled={saving}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: topic.color }}
                  />
                  <div>
                    <span className="font-medium">{topic.name}</span>
                    <div className="text-xs text-muted-foreground">
                      {topic.weeks} semanas • {DAYS_ES[topic.dayOfWeek]} • {topic.time}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="icon" variant="ghost" onClick={() => handleEdit(topic)}>
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button 
                    size="icon" 
                    variant="ghost" 
                    className="text-destructive hover:text-destructive"
                    onClick={() => handleDelete(topic.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        ))}

        {topics.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            No hay temas configurados. Agrega uno para comenzar.
          </div>
        )}
      </div>
    </div>
  );
}
