import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { days } from '../data/days';
import { TravelPrint } from './TravelPrint';

it('renders a distinct print for each itinerary, even when days share an area or train', () => {
  const seen = new Map<string, string>();
  for (const [id, day] of Object.entries(days)) {
    const artwork = renderToStaticMarkup(<TravelPrint scene={day.scene} />);
    expect(seen.get(artwork), `Duplicate banner for ${id}`).toBeUndefined();
    seen.set(artwork, id);
  }
});
