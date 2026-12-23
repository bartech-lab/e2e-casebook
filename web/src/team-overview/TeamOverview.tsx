import { useEffect, useRef, useState } from 'react';
import { sendJson } from '../http.ts';

type Tokens = { access: string; refresh: string };
const PANELS = [
  { id: 'rota', title: 'Rota' },
  { id: 'holidays', title: 'Holidays' },
  { id: 'announcements', title: 'Announcements' },
];
class SessionEnded extends Error {}

export function TeamOverview({ sandbox }: { sandbox: string }) {
  const api = `/api/s/${sandbox}`;
  const tokens = useRef<Tokens | null>(null);
  const signedIn = useRef<Promise<void> | null>(null);
  const renewing = useRef<Promise<void> | null>(null);
  const [items, setItems] = useState<Record<string, string[] | 'failed'>>({});
  const [ended, setEnded] = useState(false);

  async function signIn() {
    const res = await fetch(`${api}/team-auth/sign-in`, { method: 'POST' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    tokens.current = await res.json();
  }

  async function renew() {
    if (!tokens.current) throw new SessionEnded();
    const res = await fetch(`${api}/team-auth/refresh`, sendJson('POST', { refresh: tokens.current.refresh }));
    // The session has ended: without tokens, a panel that answers later does not try to renew it again.
    if (res.status === 401) tokens.current = null;
    if (!res.ok) throw res.status === 401 ? new SessionEnded() : new Error(`HTTP ${res.status}`);
    tokens.current = (await res.json()) as Tokens;
  }

  async function get(path: string) {
    // A click can come before the page has signed in, so every request waits for the sign-in. A failed one is
    // tried again on the next click.
    signedIn.current ??= signIn().catch((error) => {
      signedIn.current = null;
      throw error;
    });
    await signedIn.current;
    const call = () => fetch(`${api}${path}`, { headers: { authorization: `Bearer ${tokens.current?.access}` } });
    const sent = tokens.current?.access;
    let res = await call();
    // The token was renewed while this request was on its way: ask again with the new one.
    if (res.status === 401 && tokens.current && tokens.current.access !== sent) res = await call();
    if (res.status === 401) {
      renewing.current ??= renew().finally(() => (renewing.current = null));
      await renewing.current;
      res = await call();
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json() as Promise<{ items: string[] }>;
  }

  async function loadAll() {
    setItems({});
    await Promise.all(
      PANELS.map(async (p) => {
        try {
          const { items: list } = await get(`/team-panels/${p.id}`);
          setItems((cur) => ({ ...cur, [p.id]: list }));
        } catch (error) {
          if (error instanceof SessionEnded) setEnded(true);
          setItems((cur) => ({ ...cur, [p.id]: 'failed' }));
        }
      }),
    );
  }

  useEffect(() => {
    signedIn.current = null;
    void loadAll();
  }, [sandbox]);

  return (
    <section>
      <h1>Team overview</h1>
      {ended && <p role="alert">Your session has ended. Sign in again.</p>}
      <button type="button" onClick={() => void loadAll()}>
        Refresh panels
      </button>
      <div className="team-panels">
        {PANELS.map((p) => {
          const list = items[p.id];
          return (
            <section key={p.id} aria-label={p.title} className="team-panel">
              <h2>{p.title}</h2>
              {list === undefined ? (
                <p>Loading…</p>
              ) : list === 'failed' ? (
                <p>Could not load.</p>
              ) : (
                <ul>
                  {list.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </section>
  );
}
