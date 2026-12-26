import { Check, CheckCheck, ChevronLeft, ListChecks, Ticket } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Chapter } from '../components/parts';
import { tasks } from '../data/trip';
import { dayLink } from '../lib/guide';
import { longDate, type PlannedDay } from '../lib/plan';
import { useStored } from '../lib/store';

export function TasksView({ planned, target }: { planned: PlannedDay[]; target?: string }) {
  const [done, setDone] = useStored<Record<string, boolean>>('tasks', {});
  const [pendingOnly, setPendingOnly] = useState(false);
  const count = tasks.filter((t) => done[t.id]).length;
  const visible = tasks.filter(t => !pendingOnly || !done[t.id]);
  const bookings = planned.filter(day => day.book);
  useEffect(() => {
    if (target) document.getElementById(`task-${target}`)?.scrollIntoView({ block: 'center' });
  }, [target]);

  return (
    <>
      <Chapter scene="sky" title="לפני הטיסה" meta={<span><ListChecks aria-hidden />רשימת משימות</span>}>
        <p>הזמנות, כרטיסים ובדיקות אחרונות. הסימונים נשמרים רק בדפדפן הזה.</p>
      </Chapter>
      <div className="spread preparations">
        <section className="checklist" aria-label="משימות לקראת הטיול">
          <div className="list-caption">
            <h2 aria-live="polite">{count} מתוך {tasks.length} הושלמו</h2>
            <label className="pending-filter">
              <input type="checkbox" checked={pendingOnly} onChange={e => setPendingOnly(e.target.checked)} />
              <span className="switch" aria-hidden />רק מה שנותר
            </label>
          </div>
          <progress value={count} max={tasks.length} aria-label="התקדמות במשימות" />
          {!visible.length && <p className="complete" role="status"><CheckCheck aria-hidden />כל המשימות הושלמו.</p>}
          <ul className="tasks">
            {visible.map(t => (
              <li key={t.id} id={`task-${t.id}`} data-active={target === t.id || undefined}>
                <label>
                  <input type="checkbox" checked={!!done[t.id]} onChange={e => setDone({ ...done, [t.id]: e.target.checked })} />
                  <span className="check" aria-hidden><Check /></span>
                  <span>{t.text}</span>
                </label>
              </li>
            ))}
          </ul>
        </section>
        {!!bookings.length && (
          <aside className="bookings side-sheet">
            <h2><Ticket aria-hidden />הזמנות לפי יום</h2>
            {bookings.map(day => (
              <a key={day.id} href={dayLink(day)}>
                <time dateTime={day.date}>{longDate(day.date)}</time>
                <span>{day.book}</span><ChevronLeft aria-hidden />
              </a>
            ))}
          </aside>
        )}
      </div>
    </>
  );
}
