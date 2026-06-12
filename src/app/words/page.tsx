
"use client";

import { useRouter } from 'next/navigation';
import { ArrowRight, Book, Search, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { categories, words as staticWords } from '../lib/game-data';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useGameStore } from '../lib/store';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function WordsPage() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const { customWords, addCustomWord, removeCustomWord } = useGameStore();
  
  const [newWord, setNewWord] = useState('');
  const [newWordCategory, setNewWordCategory] = useState(categories[1].id); // Default to first real category
  const [isAddOpen, setIsAddOpen] = useState(false);

  // Exclude 'all' from tabs list for display
  const visibleCategories = categories.filter(c => c.id !== 'all');

  const handleAddWord = () => {
    if (newWord.trim()) {
      addCustomWord(newWordCategory, newWord.trim());
      setNewWord('');
      setIsAddOpen(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col p-6 animate-reveal">
      <div className="flex items-center justify-between mb-8">
        <Button variant="ghost" size="icon" className="rounded-full" onClick={() => router.push('/')}>
          <ArrowRight className="w-6 h-6" />
        </Button>
        <h1 className="text-2xl font-bold">قائمة الكلمات</h1>
        
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
                <Button size="icon" className="rounded-full game-gradient shadow-lg">
                    <Plus className="w-6 h-6" />
                </Button>
            </DialogTrigger>
            <DialogContent className="rounded-3xl max-w-[90vw]">
                <DialogHeader>
                    <DialogTitle className="text-center text-xl font-black">إضافة كلمة جديدة</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-muted-foreground mr-1">الفئة:</label>
                        <Select value={newWordCategory} onValueChange={setNewWordCategory}>
                            <SelectTrigger className="h-12 rounded-xl">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="rounded-xl">
                                {visibleCategories.map(cat => (
                                    <SelectItem key={cat.id} value={cat.id}>
                                        {cat.icon} {cat.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-muted-foreground mr-1">الكلمة:</label>
                        <Input 
                            placeholder="اكتب الكلمة هنا..." 
                            value={newWord}
                            onChange={(e) => setNewWord(e.target.value)}
                            className="h-12 rounded-xl"
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button onClick={handleAddWord} className="w-full h-12 rounded-xl game-gradient text-lg">
                        حفظ الكلمة
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
      </div>

      <div className="relative mb-6">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
        <Input 
            className="h-12 pr-12 rounded-xl border-2" 
            placeholder="ابحث عن كلمة..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <Tabs defaultValue={visibleCategories[0].id} className="flex-1 flex flex-col overflow-hidden">
        <div className="w-full overflow-x-auto pb-4 custom-scrollbar">
            <TabsList className="bg-transparent h-auto gap-2 p-0 flex-nowrap w-max">
                {visibleCategories.map(cat => (
                    <TabsTrigger 
                        key={cat.id} 
                        value={cat.id}
                        className="rounded-xl border-2 px-6 py-3 data-[state=active]:bg-primary data-[state=active]:text-white h-auto whitespace-nowrap"
                    >
                        {cat.icon} {cat.name}
                    </TabsTrigger>
                ))}
            </TabsList>
        </div>

        {visibleCategories.map(cat => {
            const allCategoryWords = [
                ...(staticWords[cat.id] || []),
                ...(customWords[cat.id] || [])
            ].filter(w => w.includes(searchTerm));

            return (
                <TabsContent key={cat.id} value={cat.id} className="flex-1 overflow-y-auto mt-4 pr-1">
                    <div className="grid grid-cols-2 gap-3 pb-8">
                        {allCategoryWords.map(word => {
                            const isCustom = (customWords[cat.id] || []).includes(word);
                            return (
                                <div 
                                    key={word} 
                                    className={`relative p-4 bg-white dark:bg-zinc-900 border-2 rounded-2xl text-center font-bold text-lg shadow-sm group ${isCustom ? 'border-primary/40' : ''}`}
                                >
                                    {word}
                                    {isCustom && (
                                        <button 
                                            onClick={() => removeCustomWord(cat.id, word)}
                                            className="absolute -top-2 -left-2 w-6 h-6 bg-destructive text-white rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <Trash2 className="w-3 h-3" />
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                        {allCategoryWords.length === 0 && (
                            <p className="col-span-2 text-center py-12 text-muted-foreground italic">لا توجد كلمات مطابقة</p>
                        )}
                    </div>
                </TabsContent>
            );
        })}
      </Tabs>
    </div>
  );
}
