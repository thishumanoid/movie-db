import { NextResponse } from 'next/server';
import { generateText, Output } from 'ai';
import { createGroq } from '@ai-sdk/groq';
import { z } from 'zod';

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
});

const sentimentSchema = z.object({
  sentimentClassification: z.enum(['positive', 'mixed', 'negative']),
  sentimentScore: z.number().min(0).max(100),
  summary: z.string(),
  strengths: z.array(z.string()),
  criticisms: z.array(z.string()),
  audienceAppeal: z.string(),
});



export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { movieTitle, plot, genres, rating, voteCount } = body;

    console.log('movieTitle', movieTitle);
    console.log('plot', plot);
    console.log('genres', genres);
    console.log('rating', rating);
    console.log('voteCount', voteCount);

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
      model: groq('openai/gpt-oss-120b'),
      output: Output.object({
        schema: sentimentSchema,
      }),
      prompt: prompt,
    });

    try {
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
