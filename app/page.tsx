// 'use client';

import Header from '@/components/header';
import Hero from '@/components/hero';
import Announcements from '@/components/announcements';
import Projects from '@/components/projects';
import Services from '@/components/services';
import News from '@/components/news';
import Contact from '@/components/contact';
import Footer from '@/components/footer';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
export default async function Home() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);
 const response = await supabase
  .from('todos')
  .select("*")

console.log(response)
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Header />
      {/* <div className="p-4">
        {todos?.map((t) => (
          <div key={t.id} className="border p-2 mb-2 text-red-600">
            {t.todo}d
          </div>
        ))}
      </div>       */}
      <main>
        <Hero /> 
        <Announcements />
        <Projects />
        <Services />
        <News />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
