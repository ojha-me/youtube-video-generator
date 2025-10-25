'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Edit, Trash2, Save, X } from 'lucide-react';

interface Scene {
  id: string;
  order: number;
  text: string;
  imageUrl?: string | null;
  subtitle?: string | null;
  startTime: number;
  endTime: number;
}

interface SceneItemProps {
  scene: Scene;
}

export function SceneItem({ scene }: SceneItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    text: scene.text,
    subtitle: scene.subtitle || '',
    startTime: scene.startTime.toString(),
    endTime: scene.endTime.toString(),
  });

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      const response = await fetch(`/api/scenes/${scene.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editData),
      });

      if (response.ok) {
        setIsEditing(false);
        window.location.reload(); // Refresh to show updated data
      } else {
        alert('Failed to update scene');
      }
    } catch (error) {
      console.error('Error updating scene:', error);
      alert('Error updating scene');
    }
  };

  const handleCancel = () => {
    setEditData({
      text: scene.text,
      subtitle: scene.subtitle || '',
      startTime: scene.startTime.toString(),
      endTime: scene.endTime.toString(),
    });
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this scene?')) {
      try {
        const response = await fetch(`/api/scenes/${scene.id}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          window.location.reload(); // Refresh to show updated data
        } else {
          alert('Failed to delete scene');
        }
      } catch (error) {
        console.error('Error deleting scene:', error);
        alert('Error deleting scene');
      }
    }
  };

  return (
    <div className="border rounded-lg p-4 bg-gray-50">
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono text-sm text-blue-600">
          [{scene.startTime}s - {scene.endTime}s]
        </span>
        <div className="flex items-center gap-2">
          {scene.subtitle && <Badge variant="outline">{scene.subtitle}</Badge>}
          {!isEditing && (
            <>
              <Button size="sm" variant="ghost" onClick={handleEdit}>
                <Edit className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="ghost" onClick={handleDelete}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </>
          )}
          {isEditing && (
            <>
              <Button size="sm" variant="ghost" onClick={handleSave}>
                <Save className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="ghost" onClick={handleCancel}>
                <X className="h-4 w-4" />
              </Button>
            </>
          )}
        </div>
      </div>

      {isEditing ? (
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="number"
              placeholder="Start Time"
              value={editData.startTime}
              onChange={(e) => setEditData({ ...editData, startTime: e.target.value })}
            />
            <Input
              type="number"
              placeholder="End Time"
              value={editData.endTime}
              onChange={(e) => setEditData({ ...editData, endTime: e.target.value })}
            />
          </div>
          <Input
            placeholder="Subtitle/Tone"
            value={editData.subtitle}
            onChange={(e) => setEditData({ ...editData, subtitle: e.target.value })}
          />
          <Textarea
            placeholder="Scene Text"
            value={editData.text}
            onChange={(e) => setEditData({ ...editData, text: e.target.value })}
            rows={3}
          />
        </div>
      ) : (
        <p className="text-gray-800">{scene.text}</p>
      )}
    </div>
  );
}
