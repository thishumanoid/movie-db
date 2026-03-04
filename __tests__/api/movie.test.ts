/**
 * @jest-environment node
*/

import 'next/server'
import { NextRequest } from "next/server";
import { POST } from "@/app/api/movie/route";

// mock the entire TMDBClient module
jest.mock('@/lib/TMDBClient', () => ({
  find: jest.fn(),
  movieInfo: jest.fn(),
  movieReviews: jest.fn(),
}));
 
import moviedb from '@/lib/TMDBClient';

// typed helpers for cleaner mock calls
const mockFind = moviedb.find as jest.Mock;
const mockMovieInfo = moviedb.movieInfo as jest.Mock;
const mockMovieReviews = moviedb.movieReviews as jest.Mock;

// reusable mock data
const mockFindResult = {
  movie_results: [{ id: 27205 }],
};

const mockMovieInfoResult = {
  id: 27205,
  title: 'Inception',
  overview: 'A thief who steals corporate secrets...',
  release_date: '2010-07-16',
  poster_path: '/poster.jpg',
  vote_average: 8.4,
  vote_count: 35000,
  genres: [{ name: 'Action' }, { name: 'Sci-Fi' }],
  credits: {
    cast: [
      { name: 'Leonardo DiCaprio', character: 'Cobb', profile_path: '/leo.jpg' },
      { name: 'Joseph Gordon-Levitt', character: 'Arthur', profile_path: null },
    ],
  },
};

const mockReviews = {
  results: [{ author: 'John', content: 'this is a Great movie!' }],
};

describe('POST /api/movie', () => {
  it('returns 400 when imdbId is missing', async () => {
    const request = new NextRequest('http://localhost:3000/api/movie', {
      method: 'POST',
      body: JSON.stringify({}),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toBe('imdbId is required');
  });

  it('returns 400 for invalid imdbId format', async () => {
    const request = new NextRequest('http://localhost:3000/api/movie', {
      method: 'POST',
      body: JSON.stringify({ imdbId: 'invalid-id' }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toBe('Invalid IMDb ID format');
  });

  it('returns 200 with movie data for valid imdbId', async () => {
    mockFind.mockResolvedValue(mockFindResult);
    mockMovieInfo.mockResolvedValue(mockMovieInfoResult);
    mockMovieReviews.mockResolvedValue(mockReviews);

    const request = new NextRequest('http://localhost:3000/api/movie', {
      method: 'POST',
      body: JSON.stringify({ imdbId: 'tt1375666' }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.title).toBe('Inception');
    expect(data.year).toBe('2010');
    expect(data.genres).toEqual(['Action', 'Sci-Fi']);
    expect(data.cast).toHaveLength(2);
    expect(data.cast[0].profileUrl).toBe('https://image.tmdb.org/t/p/w200/leo.jpg');
    expect(data.cast[1].profileUrl).toBeNull(); // no profile_path
    expect(data.posterUrl).toBe('https://image.tmdb.org/t/p/w500/poster.jpg');
    expect(mockFind).toHaveBeenCalledWith({ id: 'tt1375666', external_source: 'imdb_id' });
    expect(mockMovieInfo).toHaveBeenCalledWith({ id: 27205, append_to_response: 'credits' });
  });

});