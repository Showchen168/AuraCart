"use client";

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { Github, Twitter, MessageSquare, Linkedin } from 'lucide-react';

export default function CommunityPage() {
    const t = useTranslations('Community');

    return (
        <main className="container mx-auto px-4 py-20 min-h-screen flex flex-col items-center justify-center text-center">
            <div className="max-w-3xl mx-auto bg-white/50 dark:bg-slate-800/50 backdrop-blur-xl p-10 md:p-16 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl">
                <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-8">
                    <MessageSquare className="w-10 h-10 text-blue-600 dark:text-blue-400" />
                </div>

                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">{t('title')}</h1>
                <p className="text-xl text-slate-600 dark:text-slate-300 mb-12">
                    {t('description')}
                    <br /><br />
                    {t('vision')}
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                    <Button variant="outline" className="gap-2 h-12 px-6">
                        <Twitter className="w-5 h-5" /> Twitter
                    </Button>
                    <Button variant="outline" className="gap-2 h-12 px-6">
                        <Linkedin className="w-5 h-5" /> LinkedIn
                    </Button>
                    <Button className="gap-2 h-12 px-6 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 border-transparent">
                        <Github className="w-5 h-5" /> GitHub
                    </Button>
                </div>
            </div>
        </main>
    );
}
