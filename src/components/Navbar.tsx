'use client';

import { useLocale, useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const t = useTranslations();
    const currentLocale = useLocale();
    const pathname = usePathname();

    const switchLocale = (newLocale: string) => {
        const newPath = pathname.replace(`/${currentLocale}`, `/${newLocale}`);
        window.location.href = newPath;
    };

    return (
        <nav className="w-full border-b border-[#1f1f1f]">
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                <div className="font-playfair text-xl tracking-widest">
                    <span className="text-[#c9a84c]">MOON</span>FRAME
                </div>
                <div className="flex items-center gap-8 text-sm text-zinc-400">
                    <button className="hover:text-white transition">{t('Navigation.movies')}</button>
                    <button className="hover:text-white transition">{t('Navigation.recommendations')}</button>
                    <button className="hover:text-white transition">{t('Navigation.about')}</button>
                    <div className="flex gap-2">
                        <button
                            onClick={() => switchLocale('tr')}
                            className={`transition ${currentLocale === 'tr' ? 'text-white' : 'text-zinc-500 hover:text-white'}`}
                        >
                            TR
                        </button>
                        <span className="text-zinc-600">|</span>
                        <button
                            onClick={() => switchLocale('en')}
                            className={`transition ${currentLocale === 'en' ? 'text-white' : 'text-zinc-500 hover:text-white'}`}
                        >
                            EN
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}