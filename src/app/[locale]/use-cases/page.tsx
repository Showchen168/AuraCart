"use client";

import { useTranslations } from 'next-intl';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Briefcase, Plane, Heart, Home } from 'lucide-react';

export default function UseCasesPage() {
    const t = useTranslations('UseCases');

    const cases = [
        { icon: <Plane className="w-8 h-8 text-blue-500" />, title: t('case1Title'), desc: t('case1Desc') },
        { icon: <Briefcase className="w-8 h-8 text-purple-500" />, title: t('case2Title'), desc: t('case2Desc') },
        { icon: <Heart className="w-8 h-8 text-red-500" />, title: t('case3Title'), desc: t('case3Desc') },
        { icon: <Home className="w-8 h-8 text-emerald-500" />, title: t('case4Title'), desc: t('case4Desc') },
    ];

    return (
        <main className="container mx-auto px-4 py-16 min-h-screen">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-bold tracking-tight mb-4">{t('title')}</h1>
                <p className="text-xl text-slate-500 dark:text-slate-400">{t('description')}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {cases.map((useCase, i) => (
                    <Card key={i} className="hover:-translate-y-1 transition-transform duration-300">
                        <CardHeader>
                            <div className="p-3 bg-slate-100 dark:bg-slate-800/50 w-fit rounded-xl mb-4">
                                {useCase.icon}
                            </div>
                            <CardTitle>{useCase.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-slate-600 dark:text-slate-300">{useCase.desc}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </main>
    );
}
