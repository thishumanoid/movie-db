import { NextResponse } from 'next/server';
import moviedb from '@/lib/TMDBClient';
import { MovieResponse, ExternalId } from 'moviedb-promise';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const imdbId = searchParams.get('imdbId');

    if (!imdbId) {
      return NextResponse.json({ error: 'imdbId is required' }, { status: 400 });
    }

    const imdbRegex = /^tt\d{7,8}$/;
    if (!imdbRegex.test(imdbId)) {
      return NextResponse.json({ error: 'Invalid IMDb ID format' }, { status: 400 });
    }

    // Find TMDB ID using IMDb ID
    const findResult = await moviedb.find({ id: imdbId, external_source: ExternalId.ImdbId });

    if (!findResult.movie_results || findResult.movie_results.length === 0) {
      return NextResponse.json({ error: 'Movie not found on TMDB' }, { status: 404 });
    }

    const tmdbId = findResult.movie_results[0].id;

    if (!tmdbId) {
      return NextResponse.json({ error: 'Movie not found on TMDB' }, { status: 404 });
    }

    // Get full movie details and credits
    const movieInfo = (await moviedb.movieInfo({
      id: tmdbId,
      append_to_response: 'credits',
    })) as any;

    if (!movieInfo) {
      return NextResponse.json({ error: 'Movie details not found' }, { status: 404 });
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
    };

    return NextResponse.json(responseData);
  } catch (error) {
    console.error('Error fetching movie data:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
