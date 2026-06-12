"use client";

import { useRouter } from 'next/navigation';
import { ArrowRight, Trophy, Users, Hash, Star, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGameStore } from '../lib/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function StatsPage() {
  const router = useRouter();
  const { stats } = useGameStore();

  const sortedPlayers = Object.entries(stats.playerStats || {})
    .sort((a, b) => b[1].winCount - a[1].winCount);

  const topImpostor = Object.entries(stats.playerStats || {})
    .sort((a, b) => b[1].impostorCount - a[1].impostorCount)[0];

  return (
    <div className="flex-1 flex flex-col p-6 animate-reveal">
      <div className="flex items-center justify-between mb-8">
        <Button variant="ghost" size="icon" className="rounded-full" onClick={() => router.push('/')}>
          <ArrowRight className="w-6 h-6" />
        </Button>
        <h1 className="text-2xl font-bold">إحصائيات اللعبة</h1>
        <div className="w-10" />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <Card className="rounded-3xl border-2 overflow-hidden shadow-md">
            <CardHeader className="bg-primary/10 py-3 text-center">
                <Hash className="w-5 h-5 mx-auto text-primary" />
                <CardTitle className="text-sm text-primary">إجمالي الألعاب</CardTitle>
            </CardHeader>
            <CardContent className="text-center py-4">
                <span className="text-3xl font-black">{stats.totalGames}</span>
            </CardContent>
        </Card>
        <Card className="rounded-3xl border-2 overflow-hidden shadow-md">
            <CardHeader className="bg-accent/10 py-3 text-center">
                <Trophy className="w-5 h-5 mx-auto text-accent" />
                <CardTitle className="text-sm text-accent">فوز المحتال</CardTitle>
            </CardHeader>
            <CardContent className="text-center py-4">
                <span className="text-3xl font-black">{stats.impostorWins}</span>
            </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        {topImpostor && (
            <div className="bg-destructive/10 border-2 border-destructive/20 p-6 rounded-[2rem] flex items-center justify-between">
                <div>
                    <h3 className="text-destructive font-bold text-sm mb-1 uppercase">الأكثر كونه محتالاً</h3>
                    <p className="text-2xl font-black">{topImpostor[0]}</p>
                </div>
                <div className="bg-white w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm">
                    <span className="text-2xl">👺</span>
                </div>
            </div>
        )}

        <div className="space-y-4">
            <div className="flex items-center gap-2 text-primary font-bold">
                <Star className="w-5 h-5" />
                <h2>ترتيب اللاعبين (فوز)</h2>
            </div>
            
            <div className="space-y-2">
                {sortedPlayers.length === 0 ? (
                    <p className="text-center py-8 text-muted-foreground italic">لا توجد بيانات مسجلة بعد</p>
                ) : (
                    sortedPlayers.map(([name, data], idx) => (
                        <div key={name} className="flex items-center justify-between p-4 bg-white dark:bg-zinc-900 border-2 rounded-2xl shadow-sm">
                            <div className="flex items-center gap-4">
                                <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${idx === 0 ? 'bg-yellow-400 text-white' : 'bg-muted text-muted-foreground'}`}>
                                    {idx + 1}
                                </span>
                                <span className="font-bold text-lg">{name}</span>
                            </div>
                            <div className="flex gap-4 items-center">
                                <div className="text-center">
                                    <span className="block text-xs text-muted-foreground">فوز</span>
                                    <span className="font-bold text-primary">{data.winCount}</span>
                                </div>
                                <div className="text-center">
                                    <span className="block text-xs text-muted-foreground">محتال</span>
                                    <span className="font-bold text-accent">{data.impostorCount}</span>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
      </div>
    </div>
  );
}
