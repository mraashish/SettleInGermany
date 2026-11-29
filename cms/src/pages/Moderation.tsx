import { useEffect, useState } from 'react';

import { useCms } from '../cms';
import { type ModerationDecision, type QueuedPin, store } from '../store';

const REASONS: Record<string, string> = {
  wrong: 'Wrong or closed', spam: 'Spam or advert', scam: 'Scam', offensive: 'Offensive or hateful', private: 'Private home / personal data',
  illegal: 'Illegal content', cash_job: 'Cash only, no contract', other: 'Other',
};

/** Ready-made reasons the poster sees (DSA statement of reasons). Editors can edit them. */
const TEMPLATES = [
  'This place is a private home. Only public places can be pinned.',
  'This pin contains personal data of another person.',
  'This job breaks our rules (pay below the minimum wage, fees, or no contract).',
  'This pin is spam or advertising.',
  'This pin is hateful, threatening or discriminatory.',
  'This pin is not accurate any more.',
];

function summary(r: QueuedPin['reports']) {
  const by = new Map<string, number>();
  for (const x of r) by.set(x.reason, (by.get(x.reason) ?? 0) + 1);
  return [...by].map(([k, n]) => `${REASONS[k] ?? k} ×${n}`).join(', ');
}

function Row({ pin, onDone }: { pin: QueuedPin; onDone: () => void }) {
  const { toast } = useCms();
  const [reason, setReason] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const act = async (d: ModerationDecision) => {
    setError(null);
    if (d !== 'restore' && !reason.trim()) { setError('Write the reason the poster will see.'); return; }
    if (d === 'remove_suspend' && !window.confirm('Remove the pin and pause this person’s posting for 30 days?')) return;
    setBusy(true);
    try {
      await store.moderatePin(pin.id, d, d === 'restore' ? null : reason.trim());
      toast(d === 'restore' ? 'Pin restored. The same reporters can’t remove it again.' : 'Pin removed. The poster sees your reason.');
      onDone();
    } catch (e) { setError((e as Error).message); } finally { setBusy(false); }
  };
  const job = pin.job as { kind?: string; pay?: number; hours?: number; apply?: string } | null;
  return (
    <div className="card" style={{ display: 'grid', gap: 8 }}>
      <div className="row" style={{ gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        {pin.urgent ? <span className="chip" style={{ background: 'var(--danger-bg)', color: 'var(--danger)' }}>Urgent: reported as illegal</span> : null}
        <span className="chip">{pin.type}</span>
        <span className="muted small">{pin.city} · audience: {pin.audience} · by {pin.posted_by ?? 'team'} · posted {new Date(pin.created_at).toLocaleDateString()}</span>
      </div>
      <strong>{pin.title}</strong>
      {pin.note ? <p style={{ margin: 0 }}>{pin.note}</p> : null}
      {job ? <p className="small" style={{ margin: 0 }}>{job.kind} · {job.pay} €/h · {job.hours} h/week · apply: {job.apply}</p> : null}
      <p className="small muted" style={{ margin: 0 }}>
        Reports: {summary(pin.reports)} ({pin.reports.filter((r) => r.counts).length} counted)
        {pin.poster_removals ? ` · this poster had ${pin.poster_removals} pin(s) removed before` : ''}
      </p>
      <label className="field"><span className="label">Reason shown to the poster (needed to remove)</span>
        <select value="" onChange={(e) => setReason(e.target.value)} aria-label="Pick a ready-made reason">
          <option value="">Pick a ready-made reason…</option>
          {TEMPLATES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <textarea rows={2} value={reason} onChange={(e) => setReason(e.target.value)} />
      </label>
      {error ? <div className="banner danger" role="alert">{error}</div> : null}
      <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
        <button type="button" className="btn" disabled={busy} onClick={() => void act('restore')}>Restore</button>
        <button type="button" className="btn primary" disabled={busy} onClick={() => void act('remove')}>Remove</button>
        <button type="button" className="btn text" style={{ color: 'var(--danger)' }} disabled={busy} onClick={() => void act('remove_suspend')}>Remove and pause poster</button>
      </div>
    </div>
  );
}

/** Pins taken off the Neighborhood map by reports, waiting for a decision. */
export function Moderation() {
  const [list, setList] = useState<QueuedPin[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const load = () => void store.moderationQueue().then(setList).catch((e: Error) => setError(e.message));
  useEffect(load, []);
  return (
    <div className="page">
      <h1>Neighborhood review queue</h1>
      <p className="muted" style={{ margin: 0 }}>
        Pins land here after reports from 3 accounts (older than 3 days), or at once when reported as illegal. They are off the map until you decide.
        Restore puts the pin back and stops the same people from reporting it again. Remove tells the poster your reason. Aim to decide within 48 hours.
      </p>
      {error ? <div className="banner danger" role="alert">{error}</div> : null}
      {list === null ? <p className="muted">Loading…</p> : list.length === 0 ? <div className="banner ok">Nothing to review.</div> : null}
      {(list ?? []).map((p) => <Row key={p.id} pin={p} onDone={load} />)}
    </div>
  );
}
