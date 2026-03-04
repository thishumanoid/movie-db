import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Sparkles,
  TrendingUp,
  TrendingDown,
  Minus,
  CheckCircle2,
  XCircle,
  HeartPulse,
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface SentimentData {
  sentimentClassification: 'positive' | 'mixed' | 'negative';
  sentimentScore: number;
  summary: string;
  strengths: string[];
  criticisms: string[];
  audienceAppeal: string;
}

interface SentimentPanelProps {
  data: SentimentData | null;
  isLoading: boolean;
}

export default function SentimentPanel({ data, isLoading }: SentimentPanelProps) {
  if (isLoading) {
    return null; // Handled by outer Skeleton
  }

  if (!data) {
    return (
      <Card className="col-span-1 md:col-span-3 border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-900 shadow-sm mt-8">
        <CardContent className="p-6 text-center text-amber-800 dark:text-amber-400">
          <p>Sentiment analysis is currently unavailable for this title.</p>
        </CardContent>
      </Card>
    );
  }

  const {
    sentimentClassification,
    sentimentScore,
    summary,
    strengths,
    criticisms,
    audienceAppeal,
  } = data;

  const classificationConfig = {
    positive: {
      color: 'text-emerald-600 dark:text-emerald-400',
      bgClass: 'bg-emerald-100 dark:bg-emerald-900/30',
      borderClass: 'border-emerald-200 dark:border-emerald-900/50',
      icon: TrendingUp,
      progressColor: 'bg-emerald-500',
    },
    mixed: {
      color: 'text-amber-600 dark:text-amber-400',
      bgClass: 'bg-amber-100 dark:bg-amber-900/30',
      borderClass: 'border-amber-200 dark:border-amber-900/50',
      icon: Minus,
      progressColor: 'bg-amber-500',
    },
    negative: {
      color: 'text-rose-600 dark:text-rose-400',
      bgClass: 'bg-rose-100 dark:bg-rose-900/30',
      borderClass: 'border-rose-200 dark:border-rose-900/50',
      icon: TrendingDown,
      progressColor: 'bg-rose-500',
    },
  };

  const config = classificationConfig[sentimentClassification] || classificationConfig.mixed;
  const StatusIcon = config.icon;

  return (
    <Card
      className={`col-span-1 md:col-span-3 border-2 shadow-md overflow-hidden ${config.borderClass} ${config.bgClass} mt-8`}
    >
      <CardHeader className="bg-white/40 dark:bg-black/20 pb-4 border-b border-inherit px-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <CardTitle className="flex items-center text-2xl font-extrabold tracking-tight">
            <Sparkles className="w-6 h-6 mr-2 text-indigo-500" />
            AI Sentiment Analysis
          </CardTitle>
          <Badge
            variant="outline"
            className={`px-4 py-1.5 rounded-full capitalize text-base font-bold flex items-center gap-2 border-2 ${config.color} border-current bg-background/50 backdrop-blur`}
          >
            <StatusIcon className="w-4 h-4" />
            {sentimentClassification}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        {/* Score & Summary */}
        <div className="mb-8 max-w-3xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider">
              Sentiment Score
            </span>
            <span className={`text-xl font-black ${config.color}`}>{sentimentScore}/100</span>
          </div>
          <div className="h-3 w-full bg-muted/50 rounded-full overflow-hidden mb-6">
            <div
              className={`h-full transition-all duration-500 ease-in-out ${config.progressColor}`}
              style={{ width: `${sentimentScore}%` }}
            />
          </div>

          <p className="text-lg leading-relaxed text-foreground md:text-xl font-medium">
            "{summary}"
          </p>
        </div>

        {/* Strengths & Criticisms */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white/40 dark:bg-black/20 rounded-xl p-5 border border-white/20 dark:border-black/20">
            <h4 className="flex items-center font-bold text-emerald-700 dark:text-emerald-400 mb-4 text-lg">
              <CheckCircle2 className="w-5 h-5 mr-2" /> Key Strengths
            </h4>
            <ul className="space-y-3">
              {strengths?.length > 0 ? (
                strengths.map((strength, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-emerald-500 mr-2 mt-1 font-bold">•</span>
                    <span className="text-muted-foreground">{strength}</span>
                  </li>
                ))
              ) : (
                <li className="text-muted-foreground italic">No strengths identified.</li>
              )}
            </ul>
          </div>

          <div className="bg-white/40 dark:bg-black/20 rounded-xl p-5 border border-white/20 dark:border-black/20">
            <h4 className="flex items-center font-bold text-rose-700 dark:text-rose-400 mb-4 text-lg">
              <XCircle className="w-5 h-5 mr-2" /> Common Criticisms
            </h4>
            <ul className="space-y-3">
              {criticisms?.length > 0 ? (
                criticisms.map((criticism, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-rose-500 mr-2 mt-1 font-bold">•</span>
                    <span className="text-muted-foreground">{criticism}</span>
                  </li>
                ))
              ) : (
                <li className="text-muted-foreground italic">No major criticisms identified.</li>
              )}
            </ul>
          </div>
        </div>

        {/* Audience Appeal */}
        <div className="flex bg-indigo-100/50 dark:bg-indigo-900/20 rounded-lg p-5 border border-indigo-200/50 dark:border-indigo-800/50">
          <HeartPulse className="w-8 h-8 text-indigo-500 mr-4 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-indigo-900 dark:text-indigo-300 mb-1 text-sm uppercase tracking-wider">
              Audience Appeal
            </h4>
            <p className="text-indigo-800 dark:text-indigo-200/80 font-medium">
              {audienceAppeal || 'Audience appeal data unavailable.'}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
