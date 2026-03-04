
import { NextResponse } from 'next/server';
import moviedb from '@/lib/TMDBClient';
import { ExternalId } from 'moviedb-promise';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { imdbId } = body;

    console.log('imdbId', imdbId);

    if (!imdbId) {
      return NextResponse.json({ error: 'imdbId is required' }, { status: 400 });
    }

    /// regex check
    const imdbRegex = /^tt\d{7,10}$/;
    if (!imdbRegex.test(imdbId)) {
      console.log('❌ Invalid IMDb ID format:', imdbId);
      return NextResponse.json({ error: 'Invalid IMDb ID format' }, { status: 400 });
    }

    const findResult = await moviedb.find({ id: imdbId, external_source: ExternalId.ImdbId });

    console.log('👉 findResult: ', findResult);

    if (!findResult.movie_results || findResult.movie_results.length === 0) {
      return NextResponse.json({ error: 'Movie not found on TMDB' }, { status: 404 });
    }

    const tmdbId = findResult.movie_results[0].id;

    if (!tmdbId) {
      return NextResponse.json({ error: 'Movie not found on TMDB' }, { status: 404 });
    }

    // fetch more details abt the movie
    const movieInfo = (await moviedb.movieInfo({
      id: tmdbId,
      append_to_response: 'credits',
    })) as any;

    console.log('👉 movieInfo: ', movieInfo);

    if (!movieInfo) {
      return NextResponse.json({ error: 'movie details not found' }, { status: 404 });
    }

    const releaseYear = movieInfo.release_date ? movieInfo.release_date.split('-')[0] : '';

    const cast =
      movieInfo.credits?.cast?.slice(0, 5).map((actor: any) => ({
        name: actor.name,
        character: actor.character,
        profileUrl: actor.profile_path
          ? `https://image.tmdb.org/t/p/w200${actor.profile_path}`
          : null,
      })) || [];

    const genres = movieInfo.genres?.map((genre: any) => genre.name) || [];

    const reviews = await moviedb.movieReviews({ id: tmdbId });

    console.log('👉 reviews: ', reviews);

    const responseData = {
      id: movieInfo.id,
      imdbId: imdbId,
      title: movieInfo.title,
      year: releaseYear,
      plot: movieInfo.overview,
      posterUrl: movieInfo.poster_path
        ? `https://image.tmdb.org/t/p/w500${movieInfo.poster_path}`
        : null,
      rating: movieInfo.vote_average,
      voteCount: movieInfo.vote_count,
      genres: genres,
      cast: cast,
      reviews: reviews,
    };

    return NextResponse.json(responseData);
  } catch (error: any) {
    console.error('❌ Error fetching movie data:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error.message },
      { status: 500 },
    );
  }
}
