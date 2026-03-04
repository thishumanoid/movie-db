'use client';

import { AlertCircle, RefreshCcw, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useRouter } from 'next/navigation';

interface ErrorDisplayProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  showBack?: boolean;
}

export default function ErrorDisplay({
  title = 'Something went wrong',
  message,
  onRetry,
  showBack = true,
}: ErrorDisplayProps) {
  const router = useRouter();

  return (
    <Card className="w-full max-w-md mx-auto mt-12 border-red-200 bg-red-50/10 dark:bg-red-950/10 dark:border-red-900 border-2">
      <CardHeader className="flex flex-col items-center text-center pb-2">
        <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/50 flex items-center justify-center mb-4 text-red-600 dark:text-red-400">
          <AlertCircle className="w-6 h-6" />
        </div>
        <CardTitle className="text-xl text-red-700 dark:text-red-400">{title}</CardTitle>
      </CardHeader>
      <CardContent className="text-center pb-6">
        <CardDescription className="text-red-600/80 dark:text-red-300/80 text-base">
          {message}
        </CardDescription>
      </CardContent>
      <CardFooter className="flex justify-center gap-3">
        {showBack && (
          <Button variant="outline" onClick={() => router.push('/')} className="w-full">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        )}
        {onRetry && (
          <Button onClick={onRetry} className="w-full bg-red-600 hover:bg-red-700 text-white">
            <RefreshCcw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
