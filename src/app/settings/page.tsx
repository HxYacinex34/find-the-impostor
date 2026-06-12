
"use client";

import { useRouter } from 'next/navigation';
import { ArrowRight, Users, Timer, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGameStore } from '../lib/store';
import { categories, words as staticWords } from '../lib/game-data';
import { 
    Select, 
    SelectContent, 
    SelectItem, 
    SelectTrigger, 
    SelectValue 
} from "@/components/ui/select";

export default function SettingsPage() {
  const router = useRouter();
  const { settings, setSettings, startGame, players, customWords } = useGameStore();

  const handleStartGame = () => {
    let availableWords: string[] = [];

    if (settings.categoryId === 'all') {
        // Collect all words from all categories (static + custom)
        const allStatic = Object.values(staticWords).flat();
        const allCustom = Object.values(customWords).flat();
        availableWords = [...allStatic, ...allCustom];
    } else {
        // Collect words from specific category
        const currentStatic = staticWords[settings.categoryId] || [];
        const currentCustom = customWords[settings.categoryId] || [];
        availableWords = [...currentStatic, ...currentCustom];
    }

    // Fallback if category is empty
    if (availableWords.length === 0) {
        availableWords = ['محتال', 'سرقة', 'لعبة'];
    }

    const randomWord = availableWords[Math.floor(Math.random() * availableWords.length)];
    startGame(randomWord);
    router.push('/game');
  };

  return (
    <div className="flex-1 flex flex-col p-6 animate-reveal">
      <div className="flex items-center justify-between mb-8">
        <Button variant="ghost" size="icon" className="rounded-full" onClick={() => router.push('/players')}>
          <ArrowRight className="w-6 h-6" />
        </Button>
        <h1 className="text-2xl font-bold">إعدادات الجولة</h1>
        <div className="w-10" />
      </div>

      <div className="space-y-8 flex-1">
        {/* Impostor Count */}
        <div className="space-y-4">
            <div className="flex items-center gap-2 text-primary font-bold">
                <Users className="w-5 h-5" />
                <h2>عدد المحتالين</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
                {[1, 2].map((count) => (
                    <Button
                        key={count}
                        variant={settings.impostorCount === count ? 'default' : 'outline'}
                        className={`h-14 text-lg rounded-xl border-2 ${settings.impostorCount === count ? 'bg-primary' : ''}`}
                        onClick={() => setSettings({ impostorCount: count })}
                        disabled={count >= players.length - 1}
                    >
                        {count} {count === 1 ? 'محتال' : 'محتالين'}
                    </Button>
                ))}
            </div>
        </div>

        {/* Word Category */}
        <div className="space-y-4">
            <div className="flex items-center gap-2 text-primary font-bold">
                <BookOpen className="w-5 h-5" />
                <h2>فئة الكلمات</h2>
            </div>
            <Select 
                value={settings.categoryId} 
                onValueChange={(val) => setSettings({ categoryId: val })}
            >
                <SelectTrigger className="h-14 text-lg rounded-xl border-2">
                    <SelectValue placeholder="اختر الفئة..." />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                    {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id} className="text-lg py-3">
                            <span className="ml-2">{cat.icon}</span>
                            {cat.name}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>

        {/* Timer Duration */}
        <div className="space-y-4">
            <div className="flex items-center gap-2 text-primary font-bold">
                <Timer className="w-5 h-5" />
                <h2>مدة المناقشة</h2>
            </div>
            <div className="grid grid-cols-2 gap-3">
                {[
                    { label: 'دقيقة', val: 60 },
                    { label: 'دقيقتان', val: 120 },
                    { label: '3 دقائق', val: 180 },
                    { label: '5 دقائق', val: 300 },
                    { label: 'بدون مؤقت', val: 0 },
                ].map((option) => (
                    <Button
                        key={option.val}
                        variant={settings.timerDuration === option.val ? 'default' : 'outline'}
                        className={`h-12 rounded-xl border-2 ${settings.timerDuration === option.val ? 'bg-primary' : ''}`}
                        onClick={() => setSettings({ timerDuration: option.val })}
                    >
                        {option.label}
                    </Button>
                ))}
            </div>
        </div>
      </div>

      <Button
        onClick={handleStartGame}
        className="w-full h-16 text-xl rounded-2xl game-gradient shadow-lg mt-8"
      >
        بدء اللعبة الآن!
      </Button>
    </div>
  );
}
