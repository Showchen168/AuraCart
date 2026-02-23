"use client";

import { Link } from '@/i18n/routing';
import { ThemeToggle } from './ThemeToggle';
import { LocaleSwitcher } from './LocaleSwitcher';
import { ShoppingCart } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function Navbar() {
    const t = useTranslations('Navigation');
    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur">
            <div className="container mx-auto px-4 h-auto py-3 md:h-16 md:py-0 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center justify-between w-full md:w-auto">
                    <Link href="/" className="flex items-center gap-2 font-bold text-xl text-blue-600 dark:text-blue-500 shrink-0">
                        <ShoppingCart className="w-6 h-6" />
                        <span>AuraCart</span>
                    </Link>
                    <div className="flex md:hidden items-center gap-3">
                        <LocaleSwitcher />
                        <ThemeToggle />
                    </div>
                </div>
                <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto justify-between">
                    <nav className="flex items-center gap-4 text-sm font-medium overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide py-1 px-1">
                        <Link href="/" className="hover:text-blue-600 transition-colors shrink-0">{t('home')}</Link>
                        <Link href="/use-cases" className="hover:text-blue-600 transition-colors shrink-0">{t('useCases')}</Link>
                        <Link href="/development-status" className="hover:text-blue-600 transition-colors shrink-0">{t('status')}</Link>
                        <Link href="/community" className="hover:text-blue-600 transition-colors shrink-0">{t('community')}</Link>
                    </nav>
                    <div className="hidden md:flex items-center gap-3 shrink-0">
                        <LocaleSwitcher />
                        <ThemeToggle />
                    </div>
                </div>
            </div>
        </header>
    );
}
