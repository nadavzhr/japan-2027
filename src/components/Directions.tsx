import { Bus, CarTaxiFront, Footprints, Navigation, TrainFront, TramFront } from 'lucide-react';
import type { Mode, Route } from '../data/types';
import { transport } from '../lib/guide';

const icons = { walk: Footprints, train: TramFront, bus: Bus, shinkansen: TrainFront, taxi: CarTaxiFront } satisfies Record<Mode, unknown>;

export function Transit({ route }: { route: Route }) {
  return (
    <span className="transit">
      {transport(route).map(({ mode, label, color }, i) => {
        const Icon = icons[mode];
        return <span key={i}><Icon aria-hidden />{color && <i style={{ background: color }} />}<bdi>{label}</bdi></span>;
      })}
      {route.minutes && <span>{route.minutes}</span>}
    </span>
  );
}

export function Directions({ title, route, url }: { title: string; route: Route; url?: string }) {
  return (
    <div className="directions">
      <div className="directions-head">
        <h3>{title}</h3>
        <p>{route.minutes}{route.cost && <> · <bdi dir="ltr">{route.cost}</bdi></>}</p>
      </div>
      <ol>
        {route.steps.map((step, i) => {
          const Icon = icons[step.mode];
          return (
            <li key={i}>
              <Icon aria-hidden />
              <p>
                {step.line && (
                  <bdi className="line" dir="ltr">
                    <i style={{ background: step.line.color }} />
                    {step.line.name}
                  </bdi>
                )}
                {' '}{step.text}
              </p>
            </li>
          );
        })}
      </ol>
      <div className="directions-foot">
        {url && (
          <a className="button primary" href={url} target="_blank" rel="noreferrer">
            <Navigation aria-hidden />
            ניווט ב־Google Maps
          </a>
        )}
        <small>המסלול, הזמנים והמחירים משוערים.</small>
      </div>
    </div>
  );
}
