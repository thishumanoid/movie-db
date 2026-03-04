import SearchForm from '@/components/SearchForm';
import { Sparkles, Film, BarChart3 } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 relative overflow-hidden flex flex-col items-center justify-center p-4">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200/40 rounded-full blur-[100px] -z-10 animate-pulse-slow" />
      <div
        className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-rose-200/40 rounded-full blur-[100px] -z-10 animate-pulse-slow"
        style={{ animationDelay: '2s' }}
      />

      <main className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center -mt-10">
        <div className="inline-flex items-center justify-center p-2 bg-indigo-50 border border-indigo-100 rounded-2xl mb-8 shadow-sm">
          <Sparkles className="w-5 h-5 text-indigo-500 mr-2" />
          <span className="text-sm font-semibold text-indigo-800 tracking-wide uppercase">
            AI-Powered Movie Insights
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900">
          Discover Movie <br className="hidden sm:block" />
          <span className="text-indigo-600">Sentiments.</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
          Enter an IMDb ID to instantly unlock comprehensive movie details and deep AI-analyzed
          audience sentiment.
        </p>

        <div className="w-full max-w-xl mx-auto mb-16 relative">
          <div className="absolute -inset-4 bg-gradient-to-b from-indigo-500/10 to-transparent blur-2xl -z-10 rounded-full opacity-50" />
          <SearchForm />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left w-full max-w-3xl mt-8">
          <div className="flex bg-white/60 backdrop-blur-md p-6 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex-shrink-0 h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center mr-4">
              <Film className="h-6 w-6 text-slate-700" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">Instant Details</h3>
              <p className="text-slate-600 text-sm">
                Get posters, plots, ratings and cast information instantly from TMDB.
              </p>
            </div>
          </div>

          <div className="flex bg-white/60 backdrop-blur-md p-6 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex-shrink-0 h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center mr-4">
              <BarChart3 className="h-6 w-6 text-indigo-700" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">AI Audience Analysis</h3>
              <p className="text-slate-600 text-sm">
                Gemini analyzes plot and genre to predict audience reception and appeal.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="absolute bottom-6 text-center w-full text-slate-400 text-sm font-medium">
        Powered by TMDB & Google Gemini
      </footer>
    </div>
  );
}
