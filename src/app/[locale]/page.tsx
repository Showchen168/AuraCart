"use client";

import { useTranslations, useLocale } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { getMockProducts } from '@/lib/mockProducts';
import { Sparkles, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { Product } from '@/types/product';

export default function HomePage() {
    const t = useTranslations('Index');
    const locale = useLocale();

    // States for interactiveness
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [products, setProducts] = useState<Product[]>(getMockProducts(locale));
    const [currentIntent, setCurrentIntent] = useState<string | null>(null);

    // Translation helper for categories
    const getCategoryName = (category: string) => {
        if (locale !== 'zh-TW') return category;
        const dict: Record<string, string> = {
            'Apparel': '服飾',
            'Tech': '科技',
            'Home': '居家'
        };
        return dict[category] || category;
    };

    const handleGenerate = async () => {
        if (!prompt.trim()) return;

        setIsLoading(true);
        setCurrentIntent(null);

        try {
            const res = await fetch('/api/generate-cart', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt, locale }),
            });

            if (!res.ok) {
                throw new Error('Failed to generate products');
            }

            const data = await res.json();
            setProducts(data.products);
            setCurrentIntent(data.intent);
        } catch (error) {
            console.error('API Error:', error);
            // In a real app we would show a toast error here
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen pb-20">
            {/* Hero Section */}
            <section className="relative overflow-hidden pt-24 pb-32 flex flex-col items-center text-center px-4">
                {/* Background Decorative Gradients */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/20 dark:bg-blue-600/20 rounded-full blur-[100px] -z-10" />
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-500/20 dark:bg-purple-600/20 rounded-full blur-[100px] -z-10" />

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-sm font-medium mb-6 animate-fade-in">
                    <Sparkles className="w-4 h-4" />
                    <span>Agentic Commerce MVP</span>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 max-w-4xl bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">
                    {t('heroTitle')}
                </h1>
                <p className="text-xl text-slate-600 dark:text-slate-300 mb-10 max-w-2xl">
                    {t('heroSubtitle')}
                </p>

                <div className="flex w-full max-w-xl items-center space-x-2 bg-white dark:bg-slate-800 p-2 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                    <input
                        type="text"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                        placeholder={t('searchPlaceholder')}
                        className="flex-1 bg-transparent px-4 py-3 outline-none text-slate-900 dark:text-slate-100 placeholder:text-slate-400 w-full min-w-0"
                        disabled={isLoading}
                    />
                    <Button
                        onClick={handleGenerate}
                        disabled={isLoading || !prompt.trim()}
                        className="rounded-xl px-4 md:px-8 py-4 h-auto shadow-sm shadow-blue-600/20 transition-transform active:scale-95 shrink-0"
                    >
                        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : t('cta')}
                    </Button>
                </div>
            </section>

            {/* Product Grid Section */}
            <section className="container mx-auto px-4 relative min-h-[400px]">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold tracking-tight">
                        {currentIntent ? (
                            locale === 'zh-TW' ? `為您精選：${currentIntent}` : `Curated for: ${currentIntent}`
                        ) : t('featured')}
                    </h2>
                </div>

                {isLoading && (
                    <div className="absolute inset-0 z-20 flex flex-col items-center pt-20 bg-white/50 dark:bg-slate-950/50 backdrop-blur-sm rounded-xl">
                        <Loader2 className="w-10 h-10 text-blue-600 animate-spin mb-4" />
                        <p className="text-slate-600 dark:text-slate-300 font-medium">
                            {locale === 'zh-TW' ? '✨ AI 正在為您挑選最佳商品組合...' : '✨ AI is curating the best products for you...'}
                        </p>
                    </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <Card key={product.id} className="overflow-hidden group hover:shadow-md transition-shadow duration-300">
                            <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
                                {/* Normally we'd use next/image but for arbitrary external urls without config we use img */}
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={product.image_url}
                                    alt={product.title}
                                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-3 left-3">
                                    <span className="px-2 py-1 text-xs font-semibold bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-md shadow-sm">
                                        {getCategoryName(product.category)}
                                    </span>
                                </div>
                            </div>
                            <CardContent className="p-5">
                                <h3 className="font-semibold text-lg line-clamp-1 mb-1">{product.title}</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4 h-10">
                                    {product.description}
                                </p>
                                <div className="flex items-center justify-between mt-auto">
                                    <span className="font-bold text-xl">${product.price.toFixed(2)}</span>
                                    <Button variant="outline" className="h-8 px-3 text-xs w-auto shrink-0">{t('add')}</Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>
        </main>
    );
}
