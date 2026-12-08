import { Badge } from '~/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';

/** Peer cards sit one group step apart, in a stack or in columns. */
export function CardStacked() {
  return (
    <div className='flex w-full max-w-xl flex-col gap-section'>
      <div className='grid gap-section sm:grid-cols-2'>
        {['Website redesign', 'Mobile app'].map((title) => (
          <Card key={title}>
            <CardHeader>
              <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='flex flex-col items-start gap-2'>
                <Badge intent='success'>Active</Badge>
                <p className='text-body text-muted-foreground'>Two cards side by side.</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Documents</CardTitle>
        </CardHeader>
        <CardContent>
          <p className='text-body text-muted-foreground'>One card across the full width.</p>
        </CardContent>
      </Card>
    </div>
  );
}
