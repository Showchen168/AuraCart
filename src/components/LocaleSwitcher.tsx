"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/routing";
import { Button } from "./ui/Button";

export function LocaleSwitcher() {
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();

    const toggleLocale = () => {
        const nextLocale = locale === "en" ? "zh-TW" : "en";
        router.replace(pathname, { locale: nextLocale });
    };

    return (
        <Button variant="outline" onClick={toggleLocale} className="text-xs px-2 h-10">
            {locale === "en" ? "中文" : "EN"}
        </Button>
    );
}
