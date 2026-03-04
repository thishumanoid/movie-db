import '@testing-library/jest-dom';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import MovieDetail from '@/app/movie/[imdbId]/page';
import { useRouter } from 'next/navigation';
import React from 'react';

// Mocking the router
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}));

// Mocking components to simplify testing
jest.mock('@/components/MovieCard', () => ({
  __esModule: true,
  default: ({ title }: { title: string }) => <div data-testid="movie-card">{title}</div>,
}));

jest.mock('@/components/SentimentPanel', () => ({
  __esModule: true,
  default: ({ data }: { data: any }) => (
    <div data-testid="sentiment-panel">{data ? data.sentiment : 'No sentiment'}</div>
  ),
}));

jest.mock('@/components/LoadingSkeleton', () => ({
  __esModule: true,
  default: () => <div data-testid="loading-skeleton">Loading...</div>,
}));

jest.mock('@/components/ErrorDisplay', () => ({
  __esModule: true,
  default: ({ title, message, onRetry }: any) => (
    <div data-testid="error-display">
      <h1>{title}</h1>
      <p>{message}</p>
      <button onClick={onRetry}>Retry</button>
    </div>
  ),
}));

jest.mock('@/components/MovieReviews', () => ({
  __esModule: true,
  default: () => <div data-testid="movie-reviews">Reviews</div>,
}));

describe('MovieDetail Component', () => {
  const mockRouter = {
    push: jest.fn(),
  };

  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue(mockRouter);
    global.fetch = jest.fn();
    jest.clearAllMocks();
  });

  const mockParams = Promise.resolve({ imdbId: 'tt1234567' });

  it('renders loading state initially', async () => {
    (global.fetch as jest.Mock).mockImplementation(() => new Promise(() => {})); // Never resolves

    await React.act(async () => {
      render(<MovieDetail params={mockParams} />);
    });

    expect(screen.getByTestId('loading-skeleton')).toBeInTheDocument();
  });

  it('renders movie data after successful fetch', async () => {
    const mockMovieData = {
      title: 'Inception',
      year: '2010',
      posterUrl: 'http://example.com/poster.jpg',
      rating: 8.8,
      voteCount: 2000000,
      genres: ['Action', 'Sci-Fi'],
      cast: ['Leonardo DiCaprio'],
      plot: 'A thief who steals corporate secrets...',
      reviews: [],
    };

    const mockSentimentData = { sentiment: 'Positive' };

    (global.fetch as jest.Mock)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockMovieData,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockSentimentData,
      });

    await React.act(async () => {
      render(<MovieDetail params={mockParams} />);
    });

    await waitFor(() => {
      expect(screen.getByTestId('movie-card')).toBeInTheDocument();
      expect(screen.getByText('Inception')).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(screen.getByTestId('sentiment-panel')).toHaveTextContent('Positive');
    });
  });

  it('renders error display when movie fetch fails', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      json: async () => ({ error: 'Movie Not Found' }),
    });

    await React.act(async () => {
      render(<MovieDetail params={mockParams} />);
    });

    await waitFor(() => {
      expect(screen.getByTestId('error-display')).toBeInTheDocument();
      expect(screen.getAllByText('Movie Not Found').length).toBeGreaterThan(0);
    });
  });

  it('navigates back to home when "Search another movie" is clicked', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({ title: 'Inception' }),
    });

    await React.act(async () => {
      render(<MovieDetail params={mockParams} />);
    });

    const backButton = screen.getByText(/Search another movie/i);
    fireEvent.click(backButton);

    expect(mockRouter.push).toHaveBeenCalledWith('/');
  });

  it('retries fetching data when retry button is clicked', async () => {
    (global.fetch as jest.Mock)
      .mockResolvedValueOnce({
        ok: false,
        json: async () => ({ error: 'Fail' }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ title: 'Success' }),
      });

    await React.act(async () => {
      render(<MovieDetail params={mockParams} />);
    });

    await waitFor(() => {
      expect(screen.getByTestId('error-display')).toBeInTheDocument();
    });

    const retryButton = screen.getByText('Retry');
    fireEvent.click(retryButton);

    await waitFor(() => {
      expect(screen.getByTestId('movie-card')).toBeInTheDocument();
    });

    // Check that fetch was called again
    expect(global.fetch).toHaveBeenCalledTimes(3);
  });
});
