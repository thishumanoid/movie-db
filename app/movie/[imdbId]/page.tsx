'use client';

import { useEffect, useState, use, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import MovieCard from '@/components/MovieCard';
import PlotSummary from '@/components/PlotSummary';
import SentimentPanel from '@/components/SentimentPanel';
import LoadingSkeleton from '@/components/LoadingSkeleton';
import ErrorDisplay from '@/components/ErrorDisplay';
import MovieReviews from '@/components/MovieReviews';

export default function MovieDetail({ params }: { params: Promise<{ imdbId: string }> }) {
  const router = useRouter();
  const { imdbId } = use(params);

  console.log('imdb id in url', imdbId);

  const [movieData, setMovieData] = useState<any>(null);
  const [sentimentData, setSentimentData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<{ title: string; message: string } | null>(null);
  const requestCount = useRef(0);

  const fetchData = async () => {
    setIsLoading(true);
    setError(null);
    setSentimentData(null);
    const requestId = ++requestCount.current;

    try {
      const movieRes = await fetch('/api/movie', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imdbId }),
      });
      if (!movieRes.ok) {
        const errData = await movieRes.json();
        throw new Error(errData.error || 'Failed to fetch movie details');
      }
      const mData = await movieRes.json();

      // If a newer request has started, ignore this one
      if (requestId !== requestCount.current) return;

      console.log('✅ Movie data received:', mData);
      setMovieData(mData);

      console.log('🔄 Fetching sentiment for:', mData.title);
      try {
        const sentimentRes = await fetch('/api/sentiment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            movieTitle: mData.title,
            plot: mData.plot,
            genres: mData.genres,
            rating: mData.rating,
            voteCount: mData.voteCount,
          }),
        });

        if (sentimentRes.ok) {
          const sData = await sentimentRes.json();
          console.log('sentiment result: ', sData);
          setSentimentData(sData);
        } else {
          console.warn('Sentiment analysis failed, but movie data loaded');
        }
      } catch (sentimentErr) {
        console.warn('Failed to connect to sentiment API:', sentimentErr);
        // showing just movie data
      }
    } catch (err: any) {
      if (requestId !== requestCount.current) return;
      console.error('Error in detail page:', err);
      // Determine what kind of error this is
      const isNotFound = err.message.toLowerCase().includes('not found');
      const isInvalid = err.message.toLowerCase().includes('invalid');

      setError({
        title: isNotFound ? 'Movie Not Found' : isInvalid ? 'Invalid ID' : 'Error',
        message: err.message || 'An unexpected error occurred while fetching data.',
      });
    } finally {
      if (requestId === requestCount.current) {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    fetchData();
  }, [imdbId]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Header Bar */}
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center max-w-6xl">
          <Button
            variant="ghost"
            onClick={() => router.push('/')}
            className="hover:bg-slate-100 dark:hover:bg-slate-800 -ml-2"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Search another movie
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {isLoading && <LoadingSkeleton />}

        {!isLoading && error && (
          <ErrorDisplay title={error.title} message={error.message} onRetry={fetchData} />
        )}

        {!isLoading && !error && movieData && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
            <MovieCard
              title={movieData.title}
              year={movieData.year}
              posterUrl={movieData.posterUrl}
              rating={movieData.rating}
              voteCount={movieData.voteCount}
              genres={movieData.genres}
              cast={movieData.cast}
              plot={movieData.plot}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <SentimentPanel data={sentimentData} isLoading={isLoading} />
            </div>

            <MovieReviews reviews={movieData.reviews} />
          </div>
        )}
      </main>
    </div>
  );
}
