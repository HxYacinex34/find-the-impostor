"use client";

import { useRouter } from 'next/navigation';
import { ArrowRight, HelpCircle, User, AlertCircle, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AboutPage() {
  const router = useRouter();

  return (
    <div className="flex-1 flex flex-col p-6 animate-reveal">
      <div className="flex items-center justify-between mb-8">
        <Button variant="ghost" size="icon" className="rounded-full" onClick={() => router.push('/')}>
          <ArrowRight className="w-6 h-6" />
        </Button>
        <h1 className="text-2xl font-bold">حول اللعبة</h1>
        <div className="w-10" />
      </div>

      <div className="space-y-8 flex-1 overflow-y-auto pr-1">
        <section className="space-y-4">
            <div className="flex items-center gap-3 text-primary">
                <HelpCircle className="w-6 h-6" />
                <h2 className="text-xl font-black">كيف تلعب؟</h2>
            </div>
            <div className="space-y-3">
                {[
                    "يختار الجميع كلمة سرية من فئة معينة، ما عدا المحتال.",
                    "المحتال لا يعرف الكلمة السرية ويجب أن يتظاهر بالمعرفة.",
                    "يسأل اللاعبون بعضهم أسئلة ذكية لكشف المحتال.",
                    "المحتال يحاول استنتاج الكلمة من سياق الأسئلة.",
                    "في النهاية يتم التصويت لكشف المحتال."
                ].map((item, i) => (
                    <div key={i} className="flex gap-4 p-4 bg-white dark:bg-zinc-900 border-2 rounded-2xl shadow-sm">
                        <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0">{i + 1}</span>
                        <p className="text-lg leading-relaxed">{item}</p>
                    </div>
                ))}
            </div>
        </section>

        <section className="space-y-4">
            <div className="flex items-center gap-3 text-accent">
                <AlertCircle className="w-6 h-6" />
                <h2 className="text-xl font-black">شروط الفوز</h2>
            </div>
            <div className="grid grid-cols-1 gap-4">
                <div className="p-6 bg-green-500/10 border-2 border-green-500/20 rounded-3xl space-y-2">
                    <h3 className="text-green-600 font-black text-lg">اللاعبون:</h3>
                    <p className="text-muted-foreground">يفوز اللاعبون إذا تم كشف المحتال ولم يستطع تخمين الكلمة السرية.</p>
                </div>
                <div className="p-6 bg-destructive/10 border-2 border-destructive/20 rounded-3xl space-y-2">
                    <h3 className="text-destructive font-black text-lg">المحتال:</h3>
                    <p className="text-muted-foreground">يفوز المحتال إذا لم يتم كشفه، أو إذا استطاع تخمين الكلمة السرية بعد كشفه.</p>
                </div>
            </div>
        </section>

        <div className="text-center py-8 text-muted-foreground">
            <Info className="w-8 h-8 mx-auto mb-2 opacity-20" />
            <p className="text-sm">الإصدار 1.0.0</p>
            <p className="text-xs mt-1">جميع الحقوق محفوظة © 2024</p>
        </div>
      </div>
    </div>
  );
}
