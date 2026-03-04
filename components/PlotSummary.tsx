import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpenText } from 'lucide-react';

interface PlotSummaryProps {
  plot: string;
}

export default function PlotSummary({ plot }: PlotSummaryProps) {
  return (
    <Card className="col-span-1 md:col-span-2 shadow-sm border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 backdrop-blur">
      <CardHeader>
        <CardTitle className="flex items-center text-xl font-bold">
          <BookOpenText className="w-5 h-5 mr-2 text-primary" />
          Plot Summary
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground leading-relaxed text-lg">
          {plot || 'No plot summary available for this title.'}
        </p>
      </CardContent>
    </Card>
  );
}
