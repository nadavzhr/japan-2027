import { BookOpen, CalendarDays, ListChecks, MapPinned, Route, Search, WifiOff } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { DatePicker, DateRail } from './components/DateNav';
import { Finder } from './components/Finder';
import { dayOrder } from './data/trip';
import { dayLink } from './lib/guide';
import { plan, resolveOrder, todayInJapan } from './lib/plan';
import { useHotels, useStored } from './lib/store';
import { DayView } from './views/DayView';
import { MapView } from './views/MapView';
import { TasksView } from './views/TasksView';
import { TripView } from './views/TripView';
import { UsefulView } from './views/UsefulView';

const pages = [
  { route: 'day', label: 'היום', Icon: CalendarDays },
  { route: 'trip', label: 'מסלול', Icon: Route },
  { route: 'places', label: 'מקומות', Icon: MapPinned },
  { route: 'useful', label: 'שימושי', Icon: BookOpen },
  { route: 'tasks', label: 'משימות', Icon: ListChecks },
];
const readHash = () => window.location.hash.replace(/^#\/?/, '').split('/');

export function App() {
  const [[route, id, stop], setRoute] = useState(readHash);
  const [finder, setFinder] = useState(false);
  const [offline, setOffline] = useState(!navigator.onLine);
  const [lastDay, setLastDay] = useState<string>();
  const [repeat, setRepeat] = useState(0);
  const [saved, setSaved] = useStored<{ base: string; order: string[] } | null>('order', null);
  const planned = useMemo(() => plan(resolveOrder(saved)), [saved]);
  const hotels = useHotels();
  const current = pages.find(p => p.route === route) ?? pages[0];
  const page = current.route;
  const today = todayInJapan();
  const day = planned.find(d => d.id === (page === 'day' ? id : lastDay))
    ?? planned.find(d => d.date === today) ?? planned[0];
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    if (page === 'day') setLastDay(day.id);
    document.title = `${page === 'day' ? day.title : current.label} · יפן 2027`;
  }, [current, day, page]);

  useEffect(() => {
    const onNetwork = () => setOffline(!navigator.onLine);
    const onHash = () => {
      setFinder(false);
      setRoute(readHash());
      window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.ctrlKey || e.altKey || e.metaKey) return;
      if (document.querySelector('dialog[open]') || (e.target instanceof Element && e.target.closest('input, textarea, select, [contenteditable]'))) return;
      e.preventDefault();
      setFinder(true);
    };
    window.addEventListener('hashchange', onHash);
    window.addEventListener('online', onNetwork);
    window.addEventListener('offline', onNetwork);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('online', onNetwork);
      window.removeEventListener('offline', onNetwork);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  function goToResult(href: string) {
    setFinder(false);
    if (window.location.hash === href) {
      window.scrollTo(0, 0);
      setRepeat(n => n + 1);
    } else {
      window.location.hash = href;
    }
  }

  return (
    <>
      <header className="masthead">
        <div className="shell masthead-inner">
          <a className="brand" href="#/day" aria-label="יפן 2027, חזרה ליום הנוכחי">
            <img src={`${import.meta.env.BASE_URL}icon.svg`} alt="" width="40" height="40" />
            <span>יפן <bdi>2027</bdi></span>
          </a>
          {page === 'day' && <DatePicker day={day} planned={planned} />}
          <nav className="main-nav" aria-label="ניווט ראשי">
            {pages.map(({ route, label, Icon }) => (
              <a key={route} href={route === 'day' ? dayLink(day) : `#/${route}`}
                aria-current={route === page ? 'page' : undefined}
                onClick={e => { if (e.currentTarget.hash === location.hash) window.scrollTo(0, 0); }}>
                <Icon aria-hidden /><span>{label}</span>
              </a>
            ))}
          </nav>
          <button className="find-trigger" type="button" onClick={() => setFinder(true)} aria-label="חיפוש בטיול" aria-haspopup="dialog" aria-keyshortcuts="/">
            <Search aria-hidden /><span>חיפוש בטיול</span><kbd>/</kbd>
          </button>
        </div>
      </header>
      <main className="shell" data-page={page} tabIndex={-1} ref={main}>
        {offline && <p role="status" className="network"><WifiOff aria-hidden />אין חיבור לאינטרנט. ייתכן שחלק מהמפות והתמונות לא ייטענו.</p>}
        {page === 'day' && <DateRail planned={planned} day={day} />}
        <div key={repeat}>
          {page === 'day' && <DayView key={day.id} planned={planned} day={day} hotels={hotels} target={Number(stop)} />}
          {page === 'trip' && (
            <TripView planned={planned} active={day.id} changed={planned.some((d, i) => d.id !== dayOrder[i])}
              onOrder={order => setSaved({ base: dayOrder.join(), order })} onReset={() => setSaved(null)} />
          )}
          {page === 'places' && <MapView key={id} planned={planned} hotels={hotels} target={id} />}
          {page === 'useful' && <UsefulView key={id} target={id} />}
          {page === 'tasks' && <TasksView key={id} planned={planned} target={id} />}
        </div>
      </main>
      {finder && (
        <Finder planned={planned} onClose={() => setFinder(false)} onGo={goToResult} />
      )}
    </>
  );
}
