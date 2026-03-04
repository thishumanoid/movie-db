import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Feather } from 'lucide-react';

interface PlotSummaryProps {
  plot: string;
}

export default function PlotSummary({ plot }: PlotSummaryProps) {
  return (
    <Card className="pl-0 pr-0 col-span-1 border-none shadow-none bg-transparent">
      <CardHeader className='pl-0 pr-0'>
        <CardTitle className="flex items-center text-xl font-bold">
          <Feather className="w-5 h-5 mr-2 text-primary" />
          Plot Summary
        </CardTitle>
      </CardHeader>
      <CardContent className='pl-0 pr-0 -mt-5'>
        <p className="text-muted-foreground leading-relaxed text-lg">
          {plot || 'No plot summary available for this movie.'}
        </p>
      </CardContent>
    </Card>
  );
}
