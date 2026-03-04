'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Film } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function SearchForm() {
  const [imdbId, setImdbId] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const validateImdbId = (id: string) => {
    if (!id.trim()) {
      return 'IMDb ID cannot be empty.';
    }
    const regex = /^tt\d{7,8}$/;
    if (!regex.test(id.trim())) {
      return 'Must start with "tt" followed by 7-8 digits (e.g. tt0133093).';
    }
    return '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateImdbId(imdbId);

    if (validationError) {
      setError(validationError);
      return;
    }

    setError('');
    router.push(`/movie/${imdbId.trim()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto space-y-4">
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
          <Film className="h-5 w-5" />
        </div>
        <Input
          type="text"
          value={imdbId}
          onChange={(e) => {
            setImdbId(e.target.value);
            if (error) setError('');
          }}
          placeholder="e.g. tt0133093"
          className={`pl-10 pr-24 py-6 text-lg rounded-2xl shadow-sm transition-all border focus-visible:ring-1 ${
            error
              ? 'border-destructive focus-visible:ring-destructive'
              : 'border-border hover:border-muted-foreground/30 focus-visible:ring-primary focus-visible:border-primary'
          }`}
        />
        <div className="absolute inset-y-1 right-1 flex items-center">
          <Button
            type="submit"
            size="lg"
            className="rounded-xl h-full px-4 bg-primary hover:bg-primary/90 text-primary-foreground font-medium shadow-sm cursor-pointer"
          >
            <Search className="h-4 w-4 hidden sm:block" />
            Find
          </Button>
        </div>
      </div>

      {error && (
        <p className="text-sm font-medium text-destructive animate-in fade-in slide-in-from-top-1 pl-1">
          {error}
        </p>
      )}

      <div className="flex gap-2 items-center justify-center mt-8">
        <span className="text-muted-foreground/50">Try these: </span>
        <Button
          className="bg-transparent"
          variant={'outline'}
          onClick={() => setImdbId('tt2015381')}
        >
          tt2015381
        </Button>
        <Button
          className="bg-transparent"
          variant={'outline'}
          onClick={() => setImdbId('tt2015381')}
        >
          tt10872600
        </Button>
      </div>
    </form>
  );
}
