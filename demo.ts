import moviedb from './lib/TMDBClient';
import { ExternalId } from 'moviedb-promise';

async function getMovieDetails() {
  const findResult = await moviedb.find({
    id: 'tt10234724',
    external_source: ExternalId.ImdbId,
  });

  console.log('find function results: ', findResult);
  console.log('///////////////////////');

  if (findResult.tv_results && findResult.tv_results.length > 0) {
    const tvResults = await moviedb.tvInfo({ id: findResult.tv_results[0].id! });
    console.log('tv function results: ', tvResults);
  }

  if (findResult.movie_results && findResult.movie_results.length > 0) {
    const movieResults = await moviedb.movieInfo({ id: findResult.movie_results[0].id! });
    console.log('movie function results: ', movieResults);
  }
}

getMovieDetails();
