"use client";

import Link from 'next/link';
import { Play, BookOpen, BarChart3, Settings, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGameStore } from './lib/store';

export default function Home() {
  const resetGame = useGameStore(state => state.resetGame);

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-8 animate-reveal">
      <div className="text-center space-y-4">
        <div className="w-24 h-24 bg-primary rounded-3xl flex items-center justify-center mx-auto shadow-xl transform rotate-3 mb-6">
          <span className="text-5xl">🕵️‍♂️</span>
        </div>
        <h1 className="text-4xl font-bold text-primary font-headline tracking-tight">
          اعثر على المحتال
        </h1>
        <p className="text-muted-foreground max-w-xs mx-auto text-lg leading-relaxed">
          اكتشف الخائن بين أصدقائك قبل فوات الأوان!
        </p>
      </div>

      <div className="w-full space-y-4 max-w-xs">
        <Link href="/players" className="block">
          <Button 
            className="w-full h-16 text-xl rounded-2xl shadow-lg game-gradient hover:opacity-90 card-hover flex gap-3"
            onClick={() => resetGame()}
          >
            <Play className="w-6 h-6" />
            لعبة جديدة
          </Button>
        </Link>

        <div className="grid grid-cols-2 gap-4">
          <Link href="/words">
            <Button variant="outline" className="w-full h-16 rounded-2xl flex-col gap-1 card-hover border-2">
              <BookOpen className="w-5 h-5 text-accent" />
              <span className="text-sm">قائمة الكلمات</span>
            </Button>
          </Link>
          <Link href="/stats">
            <Button variant="outline" className="w-full h-16 rounded-2xl flex-col gap-1 card-hover border-2">
              <BarChart3 className="w-5 h-5 text-accent" />
              <span className="text-sm">الإحصائيات</span>
            </Button>
          </Link>
        </div>

        <Link href="/settings" className="block">
          <Button variant="secondary" className="w-full h-14 rounded-2xl gap-2 card-hover">
            <Settings className="w-5 h-5" />
            الإعدادات
          </Button>
        </Link>
        
        <Link href="/about" className="block">
          <Button variant="ghost" className="w-full h-12 rounded-2xl gap-2 text-muted-foreground">
            <Info className="w-4 h-4" />
            حول اللعبة
          </Button>
        </Link>
      </div>

      <div className="absolute bottom-6 text-xs text-muted-foreground font-medium">
        صنع بكل ❤️ للعرب
      </div>
    </div>
  );
}
