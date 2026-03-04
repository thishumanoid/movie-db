import SearchForm from '@/components/SearchForm';
import { Film, BarChart3 } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 relative overflow-hidden flex flex-col items-center justify-center p-4">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[100px] -z-10 animate-pulse-slow" />
      <div
        className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-[100px] -z-10 animate-pulse-slow"
        style={{ animationDelay: '2s' }}
      />

      <main className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center">
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">
          The Movies <span className="text-primary">DB</span> <br className="hidden sm:block" />
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
          Paste an IMDb ID. Get details and AI analysis.
        </p>

        <div className="w-full max-w-xl mx-auto mb-16 relative">
          <div className="absolute -inset-4 bg-gradient-to-b from-indigo-500/10 to-transparent blur-2xl -z-10 rounded-full opacity-50" />
          <SearchForm />
        </div>
      </main>

      <br />
      <br />
      <footer className="absolute bottom-6 text-center w-full text-muted-foreground/60 text-sm font-medium">
        Made with ❤️ by{' '}
        <a className="underline" href="https://x.com/ThisEarthian" target="_blank">
          Himanshu
        </a>
      </footer>
    </div>
  );
}
