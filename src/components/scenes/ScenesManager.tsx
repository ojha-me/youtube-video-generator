'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { SceneItem } from './SceneItem';
import { Plus } from 'lucide-react';

interface Scene {
  id: string;
  order: number;
  text: string;
  imageUrl?: string | null;
  subtitle?: string | null;
  startTime: number;
  endTime: number;
}

interface ScenesManagerProps {
  projectId: string;
  scenes: Scene[];
}

export function ScenesManager({ projectId, scenes }: ScenesManagerProps) {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [addData, setAddData] = useState({
    text: '',
    subtitle: '',
    startTime: '',
    endTime: '',
  });

  const handleAdd = async () => {
    try {
      const response = await fetch(`/api/projects/${projectId}/scenes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(addData),
      });

      if (response.ok) {
        setIsAddOpen(false);
        setAddData({ text: '', subtitle: '', startTime: '', endTime: '' });
        window.location.reload(); // Refresh to show new scene
      } else {
        alert('Failed to add scene');
      }
    } catch (error) {
      console.error('Error adding scene:', error);
      alert('Error adding scene');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Scenes</h3>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Scene
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Scene</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                <Input
                  type="number"
                  placeholder="Start Time (s)"
                  value={addData.startTime}
                  onChange={(e) => setAddData({ ...addData, startTime: e.target.value })}
                />
                <Input
                  type="number"
                  placeholder="End Time (s)"
                  value={addData.endTime}
                  onChange={(e) => setAddData({ ...addData, endTime: e.target.value })}
                />
              </div>
              <Input
                placeholder="Subtitle/Tone"
                value={addData.subtitle}
                onChange={(e) => setAddData({ ...addData, subtitle: e.target.value })}
              />
              <Textarea
                placeholder="Scene Text"
                value={addData.text}
                onChange={(e) => setAddData({ ...addData, text: e.target.value })}
                rows={4}
              />
              <Button onClick={handleAdd} className="w-full">
                Add Scene
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <div className="space-y-4">
        {scenes.map((scene) => (
          <SceneItem key={scene.id} scene={scene} />
        ))}
      </div>
    </div>
  );
}
