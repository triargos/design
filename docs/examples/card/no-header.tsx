import { CardContent } from '~/components/ui/card';

/** `CardContent` alone: a surface of its own, no shell. */
export function CardNoHeader() {
  return (
    <CardContent className='w-full max-w-xl'>
      <p className='text-body text-muted-foreground'>A card without a header.</p>
    </CardContent>
  );
}
