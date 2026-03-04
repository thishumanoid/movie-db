/**
 * @jest-environment node
*/
import { POST } from '@/app/api/sentiment/route';

// mock the ai sdk
jest.mock('ai', () => ({
  generateText: jest.fn(),
  Output: {
    object: jest.fn(),
  },
}));

// mock the groq provider
jest.mock('@ai-sdk/groq', () => ({
  createGroq: jest.fn(() => jest.fn()),
}));

import { generateText } from 'ai';

const mockGenerateText = generateText as jest.Mock;

const makeRequest = (body: object) =>
  new Request('http://localhost/api/sentiment', {
    method: 'POST',
    body: JSON.stringify(body),
    headers: { 'Content-Type': 'application/json' },
  });

const validBody = {
  movieTitle: 'Inception',
  plot: 'A thief who steals corporate secrets through dream-sharing technology.',
  genres: ['Action', 'Sci-Fi'],
  rating: 8.4,
  voteCount: 35000,
};

const mockSentimentResponse = {
  sentimentClassification: 'positive',
  sentimentScore: 88,
  summary: 'Audiences love the mind-bending plot and stunning visuals.',
  strengths: ['Innovative concept', 'Strong performances', 'Visual effects'],
  criticisms: ['Complex plot', 'Long runtime'],
  audienceAppeal: 'Appeals most to fans of cerebral sci-fi thrillers.',
};

describe('POST /api/sentiment', () => {
  it('returns 400 when movieTitle is missing', async () => {
    const response = await POST(makeRequest({ plot: 'some plot' }));
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toBe('Missing required movie details');
  });

  it('returns 400 when plot is missing', async () => {
    const response = await POST(makeRequest({ movieTitle: 'Inception' }));
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toBe('Missing required movie details');
  });

  it('returns 200 with sentiment data for valid input', async () => {
    mockGenerateText.mockResolvedValue({
      text: JSON.stringify(mockSentimentResponse),
    });

    const response = await POST(makeRequest(validBody));
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.sentimentClassification).toBe('positive');
    expect(data.sentimentScore).toBe(88);
    expect(data.strengths).toHaveLength(3);
    expect(data.criticisms).toHaveLength(2);
    expect(data).toHaveProperty('summary');
    expect(data).toHaveProperty('audienceAppeal');
  });

  it('handles json wrapped in markdown code blocks', async () => {
    mockGenerateText.mockResolvedValue({
      text: `\`\`\`json\n${JSON.stringify(mockSentimentResponse)}\n\`\`\``,
    });

    const response = await POST(makeRequest(validBody));
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.sentimentClassification).toBe('positive');
  });

  it('returns 500 when ai returns invalid json', async () => {
    mockGenerateText.mockResolvedValue({
      text: 'this is not valid json at all',
    });

    const response = await POST(makeRequest(validBody));
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data.error).toBe('Failed to process AI response');
  });

  it('returns 500 when generateText throws', async () => {
    mockGenerateText.mockRejectedValue(new Error('Groq API is down'));

    const response = await POST(makeRequest(validBody));
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data.error).toBe('Internal server error during sentiment analysis');
  });
});