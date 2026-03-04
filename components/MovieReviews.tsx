'use client';

import { useState } from 'react';
import { User, Calendar, Quote, ChevronDown, ChevronUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Review {
  author: string;
  content: string;
  created_at: string;
  id: string;
  url: string;
}

interface MovieReviewsProps {
  reviews: {
    results: Review[];
  };
}

const ReviewCard = ({ review }: { review: Review }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const maxLength = 300;
  const isLong = review.content.length > maxLength;

  const formattedDate = new Date(review.created_at).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="group relative bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-semibold text-slate-800 dark:text-slate-100">{review.author}</h4>
            <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              <Calendar className="w-3 h-3 mr-1" />
              {formattedDate}
            </div>
          </div>
        </div>
        <Quote className="w-8 h-8 text-slate-100 dark:text-slate-800" />
      </div>

      <div className="relative">
        <p
          className={cn(
            'text-slate-600 dark:text-slate-300 leading-relaxed text-sm whitespace-pre-wrap',
            !isExpanded && isLong && 'line-clamp-4',
          )}
        >
          {review.content}
        </p>

        {isLong && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 p-0 h-auto font-medium"
          >
            {isExpanded ? (
              <span className="flex items-center">
                Show Less <ChevronUp className="ml-1 w-4 h-4" />
              </span>
            ) : (
              <span className="flex items-center">
                Read Full Review <ChevronDown className="ml-1 w-4 h-4" />
              </span>
            )}
          </Button>
        )}
      </div>
    </div>
  );
};

export default function MovieReviews({ reviews }: MovieReviewsProps) {
  if (!reviews || !reviews.results || reviews.results.length === 0) {
    return (
      <Card className="border-none shadow-none bg-transparent">
        <CardContent className="pt-6 text-center text-slate-500">
          No reviews available for this movie yet.
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6 mt-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
      <div className="flex items-center justify-between px-2">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          User Reviews
          <span className="text-sm font-normal text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
            {reviews.results.length}
          </span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {reviews.results.slice(0, 10).map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>

      {reviews.results.length > 10 && (
        <div className="text-center pt-4">
          <p className="text-sm text-slate-500">
            Showing latest 10 of {reviews.results.length} reviews.
          </p>
        </div>
      )}
    </div>
  );
}
