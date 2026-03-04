import { NextResponse } from 'next/server';
import { generateText } from 'ai';
import google from '@/lib/geminiClient';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { movieTitle, plot, genres, rating, voteCount } = body;

    if (!movieTitle || !plot) {
      return NextResponse.json({ error: 'Missing required movie details' }, { status: 400 });
    }

    const prompt = `You are a film critic and audience analyst. Based on the following movie information,
provide an insightful audience sentiment analysis.
Movie: ${movieTitle}
Plot: ${plot}
Genres: ${genres?.join(', ') || 'N/A'}
TMDB Rating: ${rating}/10 (based on ${voteCount} votes)
Respond in the following JSON format only, no markdown, no extra text:
{
"sentimentClassification": "positive" | "mixed" | "negative",
"sentimentScore": <number between 0 and 100>,
"summary": "<2-3 sentence audience sentiment summary>",
"strengths": ["<strength 1>", "<strength 2>", "<strength 3>"],
"criticisms": ["<criticism 1>", "<criticism 2>"],
"audienceAppeal": "<one sentence about who this film appeals to most>"
}`;

    const { text } = await generateText({
      model: google('gemini-2.5-flash'), // Using appropriate model
      prompt: prompt,
    });

    try {
      // Clean potential markdown from response if Gemini still included it
      const cleanedText = text
        .replace(/```json/g, '')
        .replace(/```/g, '')
        .trim();
      const summaryData = JSON.parse(cleanedText);
      return NextResponse.json(summaryData);
    } catch (parseError) {
      console.error('Failed to parse Gemini response JSON:', text);
      return NextResponse.json({ error: 'Failed to process AI response' }, { status: 500 });
    }
  } catch (error) {
    console.error('Error generating sentiment analysis:', error);
    return NextResponse.json(
      { error: 'Internal server error during sentiment analysis' },
      { status: 500 },
    );
  }
}
