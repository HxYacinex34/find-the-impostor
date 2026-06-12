"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserPlus, Trash2, ArrowLeft, ArrowRight, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useGameStore } from '../lib/store';
import { useToast } from '@/hooks/use-toast';

export default function PlayersPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { players, addPlayer, removePlayer, updatePlayer } = useGameStore();
  const [newName, setNewName] = useState('');

  const handleAddPlayer = () => {
    if (players.length >= 12) {
      toast({
        title: "عذراً",
        description: "الحد الأقصى هو 12 لاعباً",
        variant: "destructive",
      });
      return;
    }
    if (newName.trim()) {
      addPlayer(newName.trim());
      setNewName('');
    }
  };

  const handleNext = () => {
    if (players.length < 3) {
      toast({
        title: "خطأ",
        description: "يجب إضافة 3 لاعبين على الأقل للبدء",
        variant: "destructive",
      });
      return;
    }
    router.push('/settings');
  };

  return (
    <div className="flex-1 flex flex-col p-6 animate-reveal">
      <div className="flex items-center justify-between mb-8">
        <Button variant="ghost" size="icon" className="rounded-full" onClick={() => router.push('/')}>
          <ArrowRight className="w-6 h-6" />
        </Button>
        <h1 className="text-2xl font-bold">إضافة اللاعبين</h1>
        <div className="w-10" />
      </div>

      <div className="flex gap-2 mb-6">
        <Input
          placeholder="اسم اللاعب الجديد..."
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddPlayer()}
          className="h-12 text-lg rounded-xl border-2 focus:ring-primary"
        />
        <Button onClick={handleAddPlayer} className="h-12 w-12 rounded-xl game-gradient p-0 shrink-0">
          <UserPlus className="w-6 h-6 text-white" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 mb-6 pr-1">
        {players.map((player) => (
          <div
            key={player.id}
            className="flex items-center gap-3 p-3 bg-white dark:bg-zinc-900 border-2 rounded-2xl shadow-sm hover:border-primary/50 transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
              <User className="w-5 h-5" />
            </div>
            <Input
              value={player.name}
              onChange={(e) => updatePlayer(player.id, e.target.value)}
              className="border-none focus-visible:ring-0 text-lg p-0 font-medium h-auto bg-transparent"
            />
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg"
              onClick={() => removePlayer(player.id)}
            >
              <Trash2 className="w-5 h-5" />
            </Button>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <div className="text-center text-sm text-muted-foreground font-medium">
          {players.length} / 12 لاعبين
        </div>
        <Button
          onClick={handleNext}
          className="w-full h-14 text-xl rounded-2xl game-gradient shadow-lg"
          disabled={players.length < 3}
        >
          متابعة الإعدادات
        </Button>
      </div>
    </div>
  );
}
