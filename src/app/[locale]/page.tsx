import { supabase } from '@/lib/supabase';
import { useTranslations } from 'next-intl';

async function getFilms() {
  const { data, error } = await supabase
    .from('films')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) console.error(error);
  return data || [];
}

export default async function Home() {
  const films = await getFilms();

  return (
    <main className="min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-playfair mb-6">Son İncelemeler</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {films.map((film) => (
            <div key={film.id} className="bg-[#111111] border border-[#1f1f1f] rounded-lg p-5">
              <h3 className="font-playfair text-xl mb-1">{film.title_tr}</h3>
              <p className="text-[#c9a84c] text-sm mb-3">★ {film.rating}/10</p>
              <p className="text-zinc-400 text-sm line-clamp-3">{film.review_tr}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}