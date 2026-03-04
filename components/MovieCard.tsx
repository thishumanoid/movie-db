import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, Calendar, Users } from 'lucide-react';
import Image from 'next/image';
import PlotSummary from './PlotSummary';

interface CastMember {
  name: string;
  character: string;
  profileUrl: string | null;
}

interface MovieCardProps {
  title: string;
  year: string;
  posterUrl: string | null;
  rating: number;
  voteCount: number;
  genres: string[];
  cast: CastMember[];
  plot: string;
}

export default function MovieCard({
  title,
  year,
  posterUrl,
  rating,
  voteCount,
  genres,
  cast,
  plot,
}: MovieCardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
      {/* Poster */}
      <div className="md:col-span-1 rounded-xl overflow-hidden shadow-lg border bg-muted relative aspect-[2/3] max-w-sm mx-auto w-full">
        {posterUrl ? (
          <Image
            src={posterUrl}
            alt={`${title} Poster`}
            fill
            className="object-cover"
            sizes="(max-w-768px) 100vw, 33vw"
            priority
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground p-6 text-center">
            <span className="mb-2">No Poster Available</span>
            <span className="text-sm">{title}</span>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="md:col-span-2 flex flex-col">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-3 text-foreground">
          {title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 mb-5 text-muted-foreground font-medium">
          <div className="flex items-center">
            <Calendar className="w-5 h-5 mr-1.5" />
            {year || 'Unknown Year'}
          </div>

          <div className="flex items-center bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-400 px-3 py-1 rounded-full text-sm font-bold">
            <Star className="w-4 h-4 mr-1.5 fill-amber-500 text-amber-500" />
            {rating.toFixed(1)}{' '}
            <span className="text-amber-800/60 dark:text-amber-500/60 ml-1 font-normal text-xs">
              ({voteCount.toLocaleString()} votes)
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {genres.length > 0 ? (
            genres.map((genre) => (
              <Badge
                key={genre}
                variant="secondary"
                className="px-3 py-1 text-sm bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-300 border-none"
              >
                {genre}
              </Badge>
            ))
          ) : (
            <Badge variant="outline">No genres listed</Badge>
          )}
        </div>

        <PlotSummary plot={plot} />

        {/* Cast Section */}
        <div className="mt-auto pt-6 border-t border-border">
          <h3 className="flex items-center text-lg font-semibold mb-4 text-foreground/90">
            <Users className="w-5 h-5 mr-2" /> Top Cast
          </h3>
          <div className="flex flex-wrap gap-6">
            {cast.length > 0 ? (
              cast.map((actor) => (
                <div
                  key={actor.name}
                  className="flex flex-col items-center max-w-[90px] text-center"
                >
                  <Avatar className="w-16 h-16 mb-2 border-2 border-background shadow-sm rounded-full overflow-hidden">
                    <AvatarImage
                      src={actor.profileUrl || ''}
                      alt={actor.name}
                      className="object-cover w-full h-full"
                    />
                    <AvatarFallback className="bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                      {actor.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .substring(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium line-clamp-1 w-full" title={actor.name}>
                    {actor.name}
                  </span>
                  <span
                    className="text-xs text-muted-foreground line-clamp-1 w-full"
                    title={actor.character}
                  >
                    {actor.character || 'Unknown'}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-sm">Cast information unavailable.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
