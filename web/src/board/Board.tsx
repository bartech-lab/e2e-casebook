import { useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from '../router.tsx';
import { STATUSES, STATUS_LABEL, cardsKey, fetchCard, fetchCards, patchCard, type Card, type Status } from './api.ts';
import { CreateCard } from './CreateCard.tsx';
import { dueLabel, useNow } from './due.ts';

type Move = { card: Card; to: Status };
type Notice = { id: number; text: string };

let lastNotice = 0;

export function Board({ sandbox, name }: { sandbox: string; name: string }) {
  const queryClient = useQueryClient();
  const key = cardsKey(sandbox);
  const cards = useQuery({ queryKey: key, queryFn: () => fetchCards(sandbox) });
  const pending = useRef(new Map<number, number>());
  // Each moved card as the server last confirmed it, for when it cannot be read again.
  const confirmed = useRef(new Map<number, Card>());
  // Kept outside the page, so a move rejected after you left the board still shows its error.
  const noticesKey = ['move-errors', sandbox];
  const { data: notices } = useQuery<Notice[]>({ queryKey: noticesKey, initialData: [], enabled: false });
  const setNotices = (change: (all: Notice[]) => Notice[]) =>
    queryClient.setQueryData<Notice[]>(noticesKey, (all) => change(all ?? []));
  const [search, setSearch] = useState('');
  const now = useNow();

  // An answer can arrive late: an older version never replaces a newer one.
  const replaceCard = (card: Card) =>
    queryClient.setQueryData<Card[]>(key, (old) =>
      old?.map((c) => (c.id === card.id && card.version >= c.version ? card : c)),
    );

  const move = useMutation({
    mutationFn: ({ card, to }: Move) => patchCard(sandbox, card.id, { status: to }, name),
    onMutate: async ({ card, to }: Move) => {
      await queryClient.cancelQueries({ queryKey: key });
      if (!pending.current.has(card.id)) confirmed.current.set(card.id, card);
      pending.current.set(card.id, (pending.current.get(card.id) ?? 0) + 1);
      queryClient.setQueryData<Card[]>(key, (old) => old?.map((c) => (c.id === card.id ? { ...c, status: to } : c)));
    },
    onSuccess: (saved) => void confirmed.current.set(saved.id, saved),
    onError: (_error, { card, to }) => {
      const id = ++lastNotice;
      setNotices((n) => [...n, { id, text: `Could not move “${card.title}” to ${STATUS_LABEL[to]}.` }]);
    },
    onSettled: async (_data, _error, { card }) => {
      const left = (pending.current.get(card.id) ?? 1) - 1;
      if (left > 0) {
        pending.current.set(card.id, left);
        return;
      }
      pending.current.delete(card.id);
      const fresh = await fetchCard(sandbox, card.id).catch(() => confirmed.current.get(card.id));
      if (fresh && !pending.current.has(card.id)) replaceCard(fresh);
    },
  });

  if (cards.isPending) return <p>Loading the board…</p>;
  if (cards.isError) return <p role="alert">Could not load the board: {cards.error.message}</p>;

  const needle = search.trim().toLowerCase();
  const visible = needle ? cards.data.filter((c) => c.title.toLowerCase().includes(needle)) : cards.data;

  return (
    <section>
      <h1>Board</h1>
      <CreateCard sandbox={sandbox} name={name} />
      <p>
        <label>
          Search cards <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>{' '}
        <span data-testid="card-count">
          {visible.length} {visible.length === 1 ? 'card' : 'cards'}
        </span>
      </p>
      {notices.length > 0 && (
        <ul aria-label="Errors">
          {notices.map((n) => (
            <li key={n.id} role="alert">
              {n.text}{' '}
              <button type="button" onClick={() => setNotices((all) => all.filter((x) => x.id !== n.id))}>
                Dismiss
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="columns">
        {STATUSES.map((status) => (
          <section key={status} aria-label={STATUS_LABEL[status]} className="column">
            <h2>{STATUS_LABEL[status]}</h2>
            <ul>
              {visible
                .filter((c) => c.status === status)
                .map((c) => (
                  <li key={c.id} data-card-id={c.id}>
                    <Link href={`/s/${sandbox}/cards/${c.id}`}>{c.title}</Link>
                    {c.dueDate && (
                      <span className="due" data-testid="due" title={c.dueDate}>
                        {' '}
                        {dueLabel(c.dueDate, now)}
                      </span>
                    )}
                    <div>
                      {STATUSES.filter((s) => s !== status).map((to) => (
                        <button
                          key={to}
                          type="button"
                          aria-label={`Move “${c.title}” to ${STATUS_LABEL[to]}`}
                          onClick={() => move.mutate({ card: c, to })}
                        >
                          → {STATUS_LABEL[to]}
                        </button>
                      ))}
                    </div>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
