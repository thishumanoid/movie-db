'use client';

import { AlertCircle, RefreshCcw, ArrowLeft, ServerCrash } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

interface ErrorDisplayProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  showBack?: boolean;
  code?: string | number;
  className?: string;
}

export default function ErrorDisplay({
  title = 'Something went wrong',
  message,
  onRetry,
  showBack = true,
  code,
  className,
}: ErrorDisplayProps) {
  const router = useRouter();

  return (
    <div
      className={cn(
        'w-full max-w-lg mx-auto mt-16 px-4',
        className
      )}
    >
      <div className="relative rounded-2xl border border-destructive/15 bg-background shadow-sm overflow-hidden">
        {/* Top accent bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-destructive/60 via-destructive to-destructive/60" />

        <div className="px-8 pt-10 pb-8">
          {/* Icon + error code row */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-destructive/8 border border-destructive/12">
              <ServerCrash className="w-7 h-7 text-destructive" strokeWidth={1.5} />
            </div>
            {code && (
              <span className="text-xs font-mono font-medium text-muted-foreground/60 bg-muted/60 px-2.5 py-1 rounded-md border border-border/50 mt-1">
                ERR_{code}
              </span>
            )}
          </div>

          {/* Title + message */}
          <div className="mb-8 space-y-2">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              {title}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {message}
            </p>
          </div>

          {/* Divider */}
          {(showBack || onRetry) && (
            <div className="h-px bg-border/50 mb-6" />
          )}

          {/* Actions */}
          {(showBack || onRetry) && (
            <div className={cn(
              'flex gap-3',
              showBack && onRetry ? 'flex-col sm:flex-row' : 'flex-row'
            )}>
              {showBack && (
                <Button
                  variant="outline"
                  onClick={() => router.back()}
                  className="flex-1 h-10 text-sm font-medium gap-2 border-border/70 hover:bg-muted/60"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Go Back
                </Button>
              )}
              {onRetry && (
                <Button
                  onClick={onRetry}
                  className="flex-1 h-10 text-sm font-medium gap-2 bg-destructive hover:bg-destructive/90 text-destructive-foreground shadow-sm"
                >
                  <RefreshCcw className="w-4 h-4" />
                  Try Again
                </Button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Subtle helper text below card */}
      <p className="text-center text-xs text-muted-foreground/50 mt-4">
        If this keeps happening, please contact support.
      </p>
    </div>
  );
}