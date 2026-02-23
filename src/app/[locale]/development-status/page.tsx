"use client";

import { useTranslations } from 'next-intl';
import { Card, CardContent } from '@/components/ui/Card';
import { CheckCircle2, CircleDashed } from 'lucide-react';

export default function DevelopmentStatusPage() {
    const t = useTranslations('Status');

    const milestones = [
        { phase: t('phase1'), status: "completed", items: [t('p1_1'), t('p1_2'), t('p1_3')] },
        { phase: t('phase2'), status: "completed", items: [t('p2_1'), t('p2_2'), t('p2_3')] },
        { phase: t('phase3'), status: "completed", items: [t('p3_1'), t('p3_2'), t('p3_3')] },
        { phase: t('phase4'), status: "pending", items: [t('p4_1'), t('p4_2'), t('p4_3')] },
        { phase: t('phase5'), status: "pending", items: [t('p5_1'), t('p5_2'), t('p5_3')] },
    ];

    return (
        <main className="container mx-auto px-4 py-16 min-h-screen">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-bold tracking-tight mb-4">{t('title')}</h1>
                <p className="text-xl text-slate-500 dark:text-slate-400">{t('description')}</p>
            </div>

            <div className="max-w-3xl mx-auto space-y-6">
                {milestones.map((milestone, i) => (
                    <Card key={i} className={`overflow-hidden border-l-4 ${milestone.status === 'completed' ? 'border-l-blue-500' : 'border-l-slate-300 dark:border-l-slate-700'}`}>
                        <CardContent className="p-6 flex items-start gap-4">
                            <div className="mt-1">
                                {milestone.status === 'completed'
                                    ? <CheckCircle2 className="w-6 h-6 text-blue-500" />
                                    : <CircleDashed className="w-6 h-6 text-slate-400" />
                                }
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-3">{milestone.phase}</h3>
                                <ul className="space-y-2">
                                    {milestone.items.map((item, j) => (
                                        <li key={j} className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                                            <div className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </main>
    );
}
