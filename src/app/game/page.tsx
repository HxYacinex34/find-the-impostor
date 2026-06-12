"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useGameStore } from '../lib/store';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff, Timer as TimerIcon, Trophy, AlertTriangle, User, RefreshCw, Home } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export default function GamePage() {
  const router = useRouter();
  const { 
    gameState, 
    players, 
    currentPlayerIndex, 
    revealed, 
    setRevealed, 
    nextPlayer, 
    finishDistribution, 
    currentWord,
    settings,
    finishDiscussion,
    votePlayer,
    winner,
    resetGame
  } = useGameStore();

  const [timeLeft, setTimeLeft] = useState(settings.timerDuration);
  const [impostorGuessing, setImpostorGuessing] = useState(false);

  // Timer logic
  useEffect(() => {
    if (gameState === 'discussion' && settings.timerDuration > 0 && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (gameState === 'discussion' && settings.timerDuration > 0 && timeLeft === 0) {
      finishDiscussion();
    }
  }, [gameState, timeLeft, settings.timerDuration, finishDiscussion]);

  if (gameState === 'setup') {
    router.push('/');
    return null;
  }

  // Phase 1: Distribution
  if (gameState === 'distribution') {
    const currentPlayer = players[currentPlayerIndex];
    const isLastPlayer = currentPlayerIndex === players.length - 1;

    return (
      <div className="flex-1 flex flex-col p-8 items-center justify-center text-center animate-reveal">
        <div className="w-full max-w-sm bg-white dark:bg-zinc-900 border-4 border-primary/20 rounded-[2.5rem] p-8 shadow-2xl space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-muted-foreground">دور اللاعب:</h2>
            <h1 className="text-4xl font-black text-primary">{currentPlayer.name}</h1>
          </div>

          {!revealed ? (
            <Button 
                onClick={() => {
                    setRevealed(true);
                    if (window.navigator?.vibrate) window.navigator.vibrate(50);
                }}
                className="w-full h-24 text-2xl rounded-3xl game-gradient gap-3 flex-col shadow-xl card-hover"
            >
                <Eye className="w-8 h-8" />
                اكشف دورك
            </Button>
          ) : (
            <div className="space-y-8 animate-in zoom-in-95 duration-300">
                <div className={`p-8 rounded-3xl ${currentPlayer.role === 'impostor' ? 'bg-destructive/10 border-4 border-destructive' : 'bg-primary/10 border-4 border-primary'}`}>
                    {currentPlayer.role === 'impostor' ? (
                        <div className="space-y-4">
                            <AlertTriangle className="w-16 h-16 text-destructive mx-auto animate-bounce" />
                            <h2 className="text-3xl font-black text-destructive">أنت المحتال!</h2>
                            <p className="text-lg text-destructive/80">حاول اكتشاف الكلمة دون أن يشعر أحد</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <h2 className="text-xl font-bold text-primary">الكلمة السرية هي:</h2>
                            <h1 className="text-5xl font-black text-primary tracking-widest">{currentWord}</h1>
                        </div>
                    )}
                </div>

                <Button 
                    onClick={() => isLastPlayer ? finishDistribution() : nextPlayer()}
                    variant="secondary"
                    className="w-full h-16 text-xl rounded-2xl gap-3 shadow-md"
                >
                    <EyeOff className="w-6 h-6" />
                    إخفاء والمتابعة
                </Button>
            </div>
          )}
        </div>
        
        <div className="mt-12">
            <Progress value={(currentPlayerIndex / players.length) * 100} className="w-64 h-3 rounded-full" />
            <p className="mt-4 text-muted-foreground font-bold">بقي {players.length - currentPlayerIndex} لاعبين</p>
        </div>
      </div>
    );
  }

  // Phase 2: Discussion
  if (gameState === 'discussion') {
    const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;
    const progress = settings.timerDuration > 0 ? (timeLeft / settings.timerDuration) * 100 : 100;

    return (
      <div className="flex-1 flex flex-col p-6 animate-reveal">
        <div className="text-center space-y-6 mb-8 mt-4">
          <h1 className="text-3xl font-black text-primary">المناقشة الجارية</h1>
          <p className="text-muted-foreground text-lg">استجوب أصدقاءك بذكاء لكشف المحتال!</p>
          
          {settings.timerDuration > 0 && (
            <div className="relative inline-flex items-center justify-center p-8 bg-primary/10 rounded-full w-48 h-48 border-8 border-white shadow-xl mx-auto overflow-hidden">
                <div className="absolute inset-0 bg-primary/20" style={{ height: `${100 - progress}%`, top: 0, transition: 'height 1s linear' }} />
                <div className="relative z-10 flex flex-col items-center">
                    <TimerIcon className="w-8 h-8 text-primary mb-1" />
                    <span className="text-4xl font-black text-primary tabular-nums">{formatTime(timeLeft)}</span>
                </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 mb-8">
            {players.map(p => (
                <div key={p.id} className="p-4 bg-muted rounded-2xl border-2 border-transparent flex items-center gap-2 font-bold">
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-primary shadow-sm">
                        <User className="w-4 h-4" />
                    </div>
                    {p.name}
                </div>
            ))}
        </div>

        <Button 
            onClick={finishDiscussion}
            className="w-full h-16 text-xl rounded-2xl game-gradient shadow-xl mt-auto"
        >
            بدء التصويت
        </Button>
      </div>
    );
  }

  // Phase 3: Voting
  if (gameState === 'voting') {
    return (
      <div className="flex-1 flex flex-col p-6 animate-reveal">
        <div className="text-center space-y-4 mb-8">
          <h1 className="text-3xl font-black text-primary">حان وقت التصويت!</h1>
          <p className="text-muted-foreground text-lg">من تظنون أنه المحتال؟</p>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto pr-1">
            {players.map(p => (
                <button 
                    key={p.id}
                    onClick={() => votePlayer(p.id)}
                    className="w-full p-5 text-right flex items-center justify-between bg-white dark:bg-zinc-900 border-2 rounded-2xl card-hover group"
                >
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                            <User className="w-6 h-6" />
                        </div>
                        <span className="text-xl font-bold">{p.name}</span>
                    </div>
                    <div className="w-8 h-8 rounded-full border-2 border-muted flex items-center justify-center group-hover:border-primary">
                        <div className="w-4 h-4 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                </button>
            ))}
        </div>
      </div>
    );
  }

  // Phase 4: Results
  if (gameState === 'results') {
    const impostor = players.find(p => p.role === 'impostor');
    const isCivWin = winner === 'civilians';

    return (
      <div className="flex-1 flex flex-col p-6 items-center justify-center text-center animate-reveal">
        <div className={`w-24 h-24 rounded-3xl flex items-center justify-center shadow-xl mb-6 ${isCivWin ? 'bg-green-500' : 'bg-destructive'}`}>
            <Trophy className="w-12 h-12 text-white" />
        </div>
        
        <h1 className={`text-5xl font-black mb-4 ${isCivWin ? 'text-green-600' : 'text-destructive'}`}>
            {isCivWin ? 'فاز اللاعبون!' : 'فاز المحتال!'}
        </h1>
        
        <p className="text-xl text-muted-foreground mb-8">
            {isCivWin ? `لقد كشفتم ${impostor?.name} بنجاح!` : `لقد خدعكم ${impostor?.name} بذكاء!`}
        </p>

        <div className="w-full max-w-xs space-y-4 bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border-4 border-muted shadow-2xl mb-12">
            <div className="space-y-1">
                <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest">المحتال كان:</h3>
                <p className="text-3xl font-black text-primary">{impostor?.name}</p>
            </div>
            <div className="w-full h-px bg-muted" />
            <div className="space-y-1">
                <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest">الكلمة كانت:</h3>
                <p className="text-3xl font-black text-accent">{currentWord}</p>
            </div>
        </div>

        <div className="w-full max-w-xs space-y-4">
            <Button onClick={resetGame} className="w-full h-16 text-xl rounded-2xl game-gradient gap-3 shadow-lg card-hover">
                <RefreshCw className="w-6 h-6" />
                لعب مرة أخرى
            </Button>
            <Button onClick={() => router.push('/')} variant="outline" className="w-full h-14 text-lg rounded-2xl border-2 gap-3 card-hover">
                <Home className="w-5 h-5" />
                العودة للرئيسية
            </Button>
        </div>
      </div>
    );
  }

  return null;
}
